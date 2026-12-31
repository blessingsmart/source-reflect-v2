<?php

namespace App\Http\Controllers;

use App\Http\Requests\EnquiryRequest;
use App\Mail\EnquiryReceived;
use App\Models\Enquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;

/**
 * Receives website enquiries. Every submission is stored first, then
 * delivered by email (Laravel mail and/or Web3Forms) and, if configured, to
 * a Leads-sheet webhook. Delivery failures are logged and never lose a lead.
 */
class EnquiryController extends Controller
{
    public function store(EnquiryRequest $request): JsonResponse
    {
        $data = $request->validated();

        // Time trap: forms submitted in under 3 seconds are almost always bots.
        $startedAt = (int) ($data['started_at'] ?? 0);
        if ($startedAt > 0 && (now()->getTimestampMs() - $startedAt) < 3000) {
            return response()->json(['ok' => true, 'message' => 'Thank you.'], 202);
        }
        unset($data['started_at'], $data['website']);

        $enquiry = Enquiry::create(array_merge($data, [
            'consent' => true,
            'ip_hash' => hash('sha256', (string) $request->ip().config('app.key')),
        ]));

        $enquiry->delivered_email = $this->deliverEmail($enquiry);
        $enquiry->delivered_webhook = $this->deliverWebhook($enquiry);
        $enquiry->save();

        if (! $enquiry->delivered_email && ! $enquiry->delivered_webhook) {
            Log::warning('Enquiry stored but not delivered to any channel', ['id' => $enquiry->id]);
        }

        return response()->json([
            'ok' => true,
            'id' => $enquiry->id,
            'message' => 'Thank you. Your enquiry has been received.',
        ]);
    }

    protected function deliverEmail(Enquiry $enquiry): bool
    {
        $delivered = false;
        $to = config('setudown.enquiry_notify_email');

        if ($to && config('mail.default') !== 'log') {
            try {
                Mail::to($to)->send(new EnquiryReceived($enquiry));
                $delivered = true;
            } catch (\Throwable $e) {
                Log::error('Enquiry mail failed: '.$e->getMessage(), ['id' => $enquiry->id]);
            }
        }

        $key = config('setudown.web3forms_access_key');
        if ($key) {
            try {
                $response = Http::timeout(8)->asForm()->post('https://api.web3forms.com/submit', [
                    'access_key' => $key,
                    'subject' => 'New website '.$enquiry->kind.': '.$enquiry->name,
                    'from_name' => 'Setudown website',
                    'name' => $enquiry->name,
                    'email' => $enquiry->email ?: 'no-email@setudown.com',
                    'phone' => $enquiry->phone,
                    'current_country' => $enquiry->current_country,
                    'destination_area' => $enquiry->destination_area,
                    'target_date' => $enquiry->target_date,
                    'household_size' => $enquiry->household_size,
                    'service' => $enquiry->service,
                    'rent_budget' => $enquiry->rent_budget,
                    'heard_about' => $enquiry->heard_about,
                    'message' => $enquiry->message,
                    'source_path' => $enquiry->source_path,
                    'enquiry_id' => $enquiry->id,
                ]);
                $delivered = $delivered || ($response->successful() && ($response->json('success') === true));
            } catch (\Throwable $e) {
                Log::error('Enquiry Web3Forms delivery failed: '.$e->getMessage(), ['id' => $enquiry->id]);
            }
        }

        return $delivered;
    }

    protected function deliverWebhook(Enquiry $enquiry): bool
    {
        $url = config('setudown.leads_webhook_url');
        if (! $url) {
            return false;
        }

        try {
            $response = Http::timeout(8)->post($url, [
                'received_at' => $enquiry->created_at->toIso8601String(),
                'status' => 'New',
                'kind' => $enquiry->kind,
                'name' => $enquiry->name,
                'email' => $enquiry->email,
                'phone' => $enquiry->phone,
                'current_country' => $enquiry->current_country,
                'destination_area' => $enquiry->destination_area,
                'target_date' => $enquiry->target_date,
                'household_size' => $enquiry->household_size,
                'service' => $enquiry->service,
                'rent_budget' => $enquiry->rent_budget,
                'source' => $enquiry->heard_about,
                'message' => $enquiry->message,
                'page' => $enquiry->source_path,
            ]);

            return $response->successful();
        } catch (\Throwable $e) {
            Log::error('Enquiry webhook failed: '.$e->getMessage(), ['id' => $enquiry->id]);

            return false;
        }
    }
}
