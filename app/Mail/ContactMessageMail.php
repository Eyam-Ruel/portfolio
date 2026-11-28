<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

class ContactMessageMail extends Mailable
{
    public function __construct(public ContactMessage $contactMessage) {}

    /**
     * L'adresse du visiteur est placée en « Répondre à » pour pouvoir lui répondre directement.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            replyTo: [new Address($this->contactMessage->email, $this->contactMessage->name)],
            subject: "Portfolio : {$this->contactMessage->subject}",
        );
    }

    /**
     * Gabarits HTML et texte, sans Markdown : le message du visiteur ne peut pas y injecter de liens ou d'images.
     */
    public function content(): Content
    {
        return new Content(
            view: 'mail.contact-message',
            text: 'mail.contact-message-text',
        );
    }
}
