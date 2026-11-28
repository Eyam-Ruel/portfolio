<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use App\Models\EducationEntry;
use App\Models\Expertise;
use App\Models\Profile;
use App\Models\Project;
use App\Models\Skill;
use App\Models\SkillGroup;
use App\Models\SocialLink;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Vue d'ensemble du contenu, avec un raccourci vers chaque section.
     */
    public function __invoke(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'profileName' => Profile::query()->value('name') ?? 'Administration',
            'counts' => [
                'unreadMessages' => ContactMessage::unread()->count(),
                'projects' => Project::count(),
                'hiddenProjects' => Project::where('is_visible', false)->count(),
                'socialLinks' => SocialLink::count(),
                'educationEntries' => EducationEntry::count(),
                'expertises' => Expertise::count(),
                'skillGroups' => SkillGroup::count(),
                'skills' => Skill::count(),
            ],
        ]);
    }
}
