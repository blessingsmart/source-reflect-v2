<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>New enquiry</title></head>
<body style="font-family: Arial, Helvetica, sans-serif; color: #1B2620; line-height: 1.5;">
    <h2 style="color:#0F7A38;">New website {{ $enquiry->kind }}</h2>
    <p>Received {{ $enquiry->created_at->timezone('Africa/Lagos')->format('D j M Y, g:ia') }} Lagos time. Reply within 2 working hours.</p>
    <table cellpadding="6" style="border-collapse: collapse; border: 1px solid #ddd;">
        @foreach ([
            'Name' => $enquiry->name,
            'Email' => $enquiry->email,
            'Phone / WhatsApp' => $enquiry->phone,
            'Current country' => $enquiry->current_country,
            'Destination area' => $enquiry->destination_area,
            'Target date' => $enquiry->target_date,
            'Household' => $enquiry->household_size,
            'Service' => $enquiry->service,
            'Rent budget' => $enquiry->rent_budget,
            'How they heard' => $enquiry->heard_about,
            'Page' => $enquiry->source_path,
        ] as $label => $value)
            @if ($value)
                <tr><th align="left" style="border:1px solid #ddd; background:#F4F1E8;">{{ $label }}</th><td style="border:1px solid #ddd;">{{ $value }}</td></tr>
            @endif
        @endforeach
    </table>
    @if ($enquiry->message)
        <h3>Message</h3>
        <p style="white-space: pre-wrap;">{{ $enquiry->message }}</p>
    @endif
    @if ($enquiry->phone)
        <p><a href="https://wa.me/{{ preg_replace('/[^0-9]/', '', $enquiry->phone) }}">Open WhatsApp chat</a></p>
    @endif
    <p style="color:#5E6B63; font-size: 12px;">Enquiry #{{ $enquiry->id }}. Add it to the Leads tab of the Scorecard today.</p>
</body>
</html>
