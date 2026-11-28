<?php

namespace App\Http\Controllers\Admin;

use App\Enums\SocialPlatform;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SocialLinkRequest;
use App\Models\SocialLink;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class SocialLinkController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/SocialLinks/Index', [
            'links' => SocialLink::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return $this->form();
    }

    public function store(SocialLinkRequest $request): RedirectResponse
    {
        SocialLink::create($request->validated());

        Inertia::flash('success', 'Lien ajouté.');

        return to_route('admin.social-links.index');
    }

    public function edit(SocialLink $socialLink): Response
    {
        return $this->form($socialLink);
    }

    public function update(SocialLinkRequest $request, SocialLink $socialLink): RedirectResponse
    {
        $socialLink->update($request->validated());

        Inertia::flash('success', 'Lien mis à jour.');

        return to_route('admin.social-links.index');
    }

    public function destroy(SocialLink $socialLink): RedirectResponse
    {
        $socialLink->delete();

        Inertia::flash('success', 'Lien supprimé.');

        return to_route('admin.social-links.index');
    }

    /**
     * Formulaire d'ajout (sans lien) ou d'édition.
     */
    private function form(?SocialLink $link = null): Response
    {
        return Inertia::render('Admin/SocialLinks/Form', [
            'link' => $link,
            'platforms' => SocialPlatform::options(),
        ]);
    }
}
