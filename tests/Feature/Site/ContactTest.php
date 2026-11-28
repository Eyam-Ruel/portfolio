<?php

namespace Tests\Feature\Site;

use App\Mail\ContactMessageMail;
use App\Models\ContactMessage;
use App\Models\Profile;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use RuntimeException;
use Tests\TestCase;

class ContactTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        Profile::factory()->create(['email' => 'profil@example.com']);
        config(['mail.contact_recipient' => null]);
    }

    /**
     * @return array<string, string>
     */
    private function validData(array $overrides = []): array
    {
        return [
            'name' => 'Recruteuse',
            'email' => 'rh@entreprise.fr',
            'subject' => "Proposition d'alternance",
            'message' => 'Bonjour, votre profil nous intéresse beaucoup.',
            'website' => '',
            ...$overrides,
        ];
    }

    public function test_message_is_stored_and_mailed_to_the_profile_address(): void
    {
        Mail::fake();

        $this->from('/')->post('/contact', $this->validData())
            ->assertRedirect('/')
            ->assertSessionHasNoErrors();

        $message = ContactMessage::sole();
        $this->assertSame("Proposition d'alternance", $message->subject);
        $this->assertNotNull($message->mailed_at);

        Mail::assertSent(ContactMessageMail::class, fn (ContactMessageMail $mail) => $mail->hasTo('profil@example.com')
            && $mail->hasReplyTo('rh@entreprise.fr')
            && $mail->hasSubject("Portfolio : Proposition d'alternance"));
    }

    public function test_configured_recipient_takes_precedence(): void
    {
        Mail::fake();
        config(['mail.contact_recipient' => 'boite@example.com']);

        $this->post('/contact', $this->validData());

        Mail::assertSent(ContactMessageMail::class, fn (ContactMessageMail $mail) => $mail->hasTo('boite@example.com'));
    }

    public function test_message_is_kept_when_the_mail_cannot_be_sent(): void
    {
        Mail::shouldReceive('to')->andThrow(new RuntimeException('SMTP indisponible'));

        $this->from('/')->post('/contact', $this->validData())->assertSessionHasNoErrors();

        $this->assertNull(ContactMessage::sole()->mailed_at);
    }

    public function test_bots_filling_the_honeypot_get_a_fake_success(): void
    {
        Mail::fake();

        $this->from('/')->post('/contact', $this->validData(['website' => 'https://spam.example']))
            ->assertRedirect('/')
            ->assertSessionHasNoErrors();

        $this->assertDatabaseEmpty('contact_messages');
        Mail::assertNothingSent();
    }

    public function test_invalid_messages_are_rejected(): void
    {
        Mail::fake();

        $this->post('/contact', $this->validData([
            'name' => 'A',
            'email' => 'pas-un-email',
            'subject' => "Objet\r\nBcc: victime@example.com",
            'message' => 'Court',
        ]))->assertSessionHasErrors(['name', 'email', 'subject', 'message']);

        $this->assertDatabaseEmpty('contact_messages');
    }

    public function test_sending_is_limited_to_five_messages_per_hour(): void
    {
        Mail::fake();

        for ($i = 0; $i < 5; $i++) {
            $this->post('/contact', $this->validData())->assertSessionHasNoErrors();
        }

        $this->post('/contact', $this->validData())->assertSessionHasErrors('message');
        $this->assertDatabaseCount('contact_messages', 5);
    }

    public function test_mail_escapes_the_visitor_content(): void
    {
        $message = ContactMessage::factory()->make(['message' => '<img src="https://pistage.example/pixel.gif">']);

        $html = (new ContactMessageMail($message))->render();

        $this->assertStringNotContainsString('<img src="https://pistage.example', $html);
        $this->assertStringContainsString('&lt;img', $html);
    }
}
