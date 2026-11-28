<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Http\Resources\EducationEntryResource;
use App\Http\Resources\ProfileResource;
use App\Http\Resources\ProjectResource;
use App\Http\Resources\SiteProfileResource;
use App\Http\Resources\SkillGroupResource;
use App\Http\Resources\SocialLinkResource;
use App\Models\EducationEntry;
use App\Models\Expertise;
use App\Models\Profile;
use App\Models\Project;
use App\Models\SkillGroup;
use App\Models\SocialLink;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    /**
     * Page d'accueil : tout le contenu du portfolio, envoyé en une seule réponse.
     */
    public function __invoke(): Response
    {
        $profile = Profile::current();

        return Inertia::render('Home', [
            'site' => SiteProfileResource::make($profile)->resolve(),
            'profile' => ProfileResource::make($profile)->resolve(),
            'links' => SocialLinkResource::collection(SocialLink::ordered()->get())->resolve(),
            'education' => EducationEntryResource::collection(EducationEntry::ordered()->get())->resolve(),
            'expertise' => Expertise::ordered()->pluck('label'),
            'skillGroups' => SkillGroupResource::collection(SkillGroup::ordered()->with('skills')->get())->resolve(),
            'projects' => ProjectResource::collection(Project::published()->with('technologies', 'skills')->get())->resolve(),
        ])->withViewData('meta', [
            'title' => "{$profile->name} · {$profile->role}",
            // Les moteurs de recherche affichent environ 160 caractères.
            'description' => Str::limit($profile->tagline, 160),
        ]);
    }
}
