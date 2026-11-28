<?php

namespace Tests\Feature\Admin;

use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ContactMessageTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();

        $this->actingAsAdmin();
    }

    public function test_messages_are_listed_newest_first_without_their_body(): void
    {
        ContactMessage::factory()->create(['subject' => 'Ancien', 'created_at' => now()->subDay()]);
        ContactMessage::factory()->create(['subject' => 'Récent']);

        $this->get('/admin/messages')->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Messages/Index')
            ->where('messages.0.subject', 'Récent')
            ->where('messages.1.subject', 'Ancien')
            ->missing('messages.0.message'));
    }

    public function test_opening_a_message_marks_it_as_read(): void
    {
        $message = ContactMessage::factory()->create();

        $this->get("/admin/messages/{$message->id}")->assertInertia(fn (Assert $page) => $page
            ->component('Admin/Messages/Show')
            ->where('message.message', $message->message));

        $this->assertNotNull($message->fresh()->read_at);
    }

    public function test_messages_can_be_deleted(): void
    {
        $message = ContactMessage::factory()->create();

        $this->delete("/admin/messages/{$message->id}")->assertRedirect('/admin/messages');

        $this->assertModelMissing($message);
    }

    public function test_dashboard_counts_unread_messages(): void
    {
        ContactMessage::factory()->count(2)->create();
        ContactMessage::factory()->read()->create();

        $this->get('/admin')->assertInertia(fn (Assert $page) => $page->where('counts.unreadMessages', 2));
    }
}
