<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ProfileRequest;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class ProfileController extends Controller
{
    public function edit(): Response
    {
        return Inertia::render('Admin/Profile', [
            'profile' => Profile::current(),
        ]);
    }

    public function update(ProfileRequest $request): RedirectResponse
    {
        Profile::current()->update($request->validated());

        Inertia::flash('success', 'Profil mis à jour.');

        return to_route('admin.profile.edit');
    }
}
