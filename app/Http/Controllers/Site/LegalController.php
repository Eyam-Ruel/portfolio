<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Resources\SiteProfileResource;
use App\Models\Profile;
use Inertia\Inertia;
use Inertia\Response;

class LegalController extends Controller
{
    public function __invoke(): Response
    {
        $profile = Profile::current();

        return Inertia::render('Legal', [
            'site' => SiteProfileResource::make($profile)->resolve(),
        ])->withViewData('meta', [
            'title' => "Mentions légales · {$profile->name}",
            'description' => "Mentions légales et politique de confidentialité du portfolio de {$profile->name}.",
        ]);
    }
}
