<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Requests\ContactRequest;
use App\Mail\ContactMessageMail;
use App\Models\ContactMessage;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Throwable;

class ContactController extends Controller
{
    private const SUCCESS = 'Merci ! Votre message a bien été envoyé. Je vous réponds au plus vite.';

    /**
     * Enregistre le message puis l'envoie par mail.
     * Si l'envoi échoue, le message reste consultable dans l'administration : il n'est jamais perdu.
     * Les robots repérés par le pot de miel reçoivent la même réponse, sans enregistrement.
     */
    public function __invoke(ContactRequest $request): RedirectResponse
    {
        if ($request->isFromBot()) {
            return Inertia::flash('success', self::SUCCESS)->back();
        }

        $contactMessage = ContactMessage::create($request->safe()->except('website'));

        try {
            Mail::to(config('mail.contact_recipient') ?: Profile::current()->email)
                ->send(new ContactMessageMail($contactMessage));

            $contactMessage->forceFill(['mailed_at' => now()])->save();
        } catch (Throwable $exception) {
            report($exception);
        }

        return Inertia::flash('success', self::SUCCESS)->back();
    }
}
