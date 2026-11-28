<?php

namespace App\Http\Resources;

use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Projet tel qu'affiché sur le site : dates au format AAAA-MM, image regroupée.
 *
 * @mixin Project
 */
class ProjectResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'slug' => $this->slug,
            'title' => $this->title,
            'summary' => $this->summary,
            'image' => $this->image_path === null ? null : [
                'url' => $this->image_url,
                'alt' => $this->image_alt ?? '',
                'width' => $this->image_width,
                'height' => $this->image_height,
            ],
            'url' => $this->url,
            'start' => $this->started_on->format('Y-m'),
            'end' => $this->ended_on?->format('Y-m'),
            'featured' => $this->is_featured,
            'stack' => $this->technologies->pluck('name')->all(),
            'skills' => $this->skills->pluck('label')->all(),
        ];
    }
}
