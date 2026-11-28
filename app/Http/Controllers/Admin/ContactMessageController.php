<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    /**
     * Messages reçus, du plus récent au plus ancien.
     */
    public function index(): Response
    {
        return Inertia::render('Admin/Messages/Index', [
            'messages' => ContactMessage::query()
                ->latest()
                ->get(['id', 'name', 'email', 'subject', 'mailed_at', 'read_at', 'created_at']),
        ]);
    }

    /**
     * Affiche un message et le marque comme lu.
     */
    public function show(ContactMessage $message): Response
    {
        $message->markAsRead();

        return Inertia::render('Admin/Messages/Show', [
            'message' => $message,
        ]);
    }

    public function destroy(ContactMessage $message): RedirectResponse
    {
        $message->delete();

        Inertia::flash('success', 'Message supprimé.');

        return to_route('admin.messages.index');
    }
}
