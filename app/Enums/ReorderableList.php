<?php

namespace App\Enums;

use App\Models\EducationEntry;
use App\Models\Expertise;
use App\Models\SkillGroup;
use App\Models\SocialLink;
use Illuminate\Database\Eloquent\Model;

/**
 * Listes dont l'ordre d'affichage se règle dans l'administration (segment d'URL => modèle).
 */
enum ReorderableList: string
{
    case SocialLinks = 'social-links';
    case EducationEntries = 'education-entries';
    case Expertises = 'expertises';
    case SkillGroups = 'skill-groups';

    /**
     * @return class-string<Model>
     */
    public function modelClass(): string
    {
        return match ($this) {
            self::SocialLinks => SocialLink::class,
            self::EducationEntries => EducationEntry::class,
            self::Expertises => Expertise::class,
            self::SkillGroups => SkillGroup::class,
        };
    }
}
