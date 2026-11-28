<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CvRequest;
use App\Models\Profile;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class CvController extends Controller
{
    /**
     * Remplace le CV : l'ancien fichier n'est supprimé qu'une fois le nouveau enregistré.
     */
    public function update(CvRequest $request): RedirectResponse
    {
        $profile = Profile::current();
        $previousPath = $profile->cv_path;

        $path = $request->file('cv')->storeAs(Profile::FILE_DIRECTORY, 'cv-'.now()->format('Ymd-His').'.pdf', 'public');

        $profile->update(['cv_path' => $path]);

        if ($previousPath !== null && $previousPath !== $path) {
            Storage::disk('public')->delete($previousPath);
        }

        Inertia::flash('success', 'CV mis à jour.');

        return to_route('admin.profile.edit');
    }

    public function destroy(): RedirectResponse
    {
        $profile = Profile::current();

        if ($profile->cv_path !== null) {
            Storage::disk('public')->delete($profile->cv_path);
            $profile->update(['cv_path' => null]);
        }

        Inertia::flash('success', 'CV supprimé.');

        return to_route('admin.profile.edit');
    }
}
