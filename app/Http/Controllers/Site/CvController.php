<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Profile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CvController extends Controller
{
    /**
     * Télécharge le CV sous un nom lisible. L'URL /cv reste stable quand le fichier est remplacé.
     */
    public function __invoke(): StreamedResponse
    {
        $profile = Profile::current();

        abort_if($profile->cv_path === null || ! Storage::disk('public')->exists($profile->cv_path), 404);

        $fileName = 'CV-'.Str::slug($profile->name, '-').'.pdf';

        return Storage::disk('public')->download($profile->cv_path, $fileName, ['Content-Type' => 'application/pdf']);
    }
}
