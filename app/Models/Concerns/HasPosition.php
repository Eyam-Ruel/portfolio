<?php

namespace App\Models\Concerns;

use Illuminate\Database\Eloquent\Attributes\Scope;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Support\Facades\DB;

/**
 * Ordre d'affichage choisi dans l'administration (colonne `position`).
 */
trait HasPosition
{
    /**
     * Initialise la position à la suite des éléments existants si elle n'est pas fournie.
     */
    public static function bootHasPosition(): void
    {
        static::creating(function (self $model): void {
            $model->position ??= (int) $model->siblingsQuery()->max('position') + 1;
        });
    }

    /**
     * Enregistre un nouvel ordre d'affichage : la position de chaque élément est son rang dans la liste.
     *
     * @param  list<int>  $ids
     */
    public static function reorder(array $ids): void
    {
        DB::transaction(function () use ($ids): void {
            foreach ($ids as $position => $id) {
                static::query()->whereKey($id)->update(['position' => $position]);
            }
        });
    }

    /**
     * Éléments partageant le même ordre d'affichage (toute la table par défaut).
     *
     * @return Builder<static>
     */
    protected function siblingsQuery(): Builder
    {
        return static::query();
    }

    /**
     * Trie selon l'ordre d'affichage, l'identifiant départageant les égalités.
     *
     * @param  Builder<static>  $query
     */
    #[Scope]
    protected function ordered(Builder $query): void
    {
        $query->orderBy('position')->orderBy('id');
    }
}
