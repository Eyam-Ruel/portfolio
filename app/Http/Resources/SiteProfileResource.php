<?php

namespace App\Http\Resources;

use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * Infos du profil utiles à toutes les pages publiques (header, footer, contact).
 *
 * @mixin Profile
 */
class SiteProfileResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'name' => $this->name,
            'email' => $this->email,
            'hasCv' => $this->cv_path !== null,
        ];
    }
}
