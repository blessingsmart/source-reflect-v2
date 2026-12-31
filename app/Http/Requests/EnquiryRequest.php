<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class EnquiryRequest extends FormRequest
{
    public const SERVICES = [
        'lagos-landing',
        'home-finder',
        'settle-in-complete',
        'move-coordination',
        'visit-and-event-concierge',
        'corporate-settling-in',
        'not-sure',
    ];

    public const HOUSEHOLDS = ['Just me', '2 adults', 'Family with children', 'Other'];

    public const RENT_BANDS = ['Not looking for a home', 'Up to ₦4m a year', '₦4m to ₦10m a year', 'Above ₦10m a year', 'Not sure yet'];

    public const HEARD = ['Google search', 'Instagram or TikTok', 'LinkedIn', 'A friend or family member', 'A partner (agent, host, mover)', 'Google Maps', 'Other'];

    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $kind = $this->input('kind', 'enquiry');

        return [
            'kind' => ['required', Rule::in(['enquiry', 'checklist', 'employer'])],
            'name' => ['required', 'string', 'min:2', 'max:120'],
            'email' => [$kind === 'checklist' ? 'nullable' : 'required', 'email:rfc', 'max:190'],
            'phone' => [$kind === 'checklist' ? 'required' : 'nullable', 'string', 'min:7', 'max:40', 'regex:/^[+0-9() .-]+$/'],
            'current_country' => ['nullable', 'string', 'max:80'],
            'destination_area' => ['nullable', 'string', 'max:80'],
            'target_date' => ['nullable', 'string', 'max:40'],
            'household_size' => ['nullable', 'string', 'max:40'],
            'service' => ['nullable', Rule::in(self::SERVICES)],
            'rent_budget' => ['nullable', 'string', 'max:40'],
            'heard_about' => ['nullable', 'string', 'max:80'],
            'message' => ['nullable', 'string', 'max:3000'],
            'consent' => ['accepted'],
            'source_path' => ['nullable', 'string', 'max:190'],
            // Honeypot: must stay empty. Bots that fill every field are rejected silently.
            'website' => ['prohibited'],
            // Time trap: the form must have been open for at least 3 seconds.
            'started_at' => ['nullable', 'integer'],
        ];
    }

    public function messages(): array
    {
        return [
            'consent.accepted' => 'Please confirm you have read the privacy notice.',
            'phone.regex' => 'Please enter a phone number using digits, spaces, + and dashes only.',
            'website.prohibited' => 'Submission rejected.',
        ];
    }
}
