<?php

namespace Database\Seeders\Concerns;

use Illuminate\Support\Facades\Storage;
use RuntimeException;

/**
 * Contenu initial du site (repris de l'ancienne version statique) et copie de ses fichiers.
 */
trait ReadsSeedData
{
    /**
     * @return array<mixed>
     */
    protected function seedData(string $name): array
    {
        $path = database_path("seeders/data/{$name}.json");

        return json_decode((string) file_get_contents($path), true, flags: JSON_THROW_ON_ERROR);
    }

    /**
     * Copie un fichier de `database/seeders/data/files/` vers le disque `public`, où l'administration gère les envois.
     * Un fichier déjà présent (par exemple remplacé depuis l'administration) n'est pas écrasé.
     * Retourne le chemin sur le disque, ou null si le fichier source n'existe pas.
     */
    protected function importSeedFile(string $sourcePath, string $targetPath): ?string
    {
        $disk = Storage::disk('public');

        if ($disk->exists($targetPath)) {
            return $targetPath;
        }

        $source = database_path("seeders/data/files/{$sourcePath}");

        if (! is_file($source)) {
            return null;
        }

        if (! $disk->put($targetPath, (string) file_get_contents($source))) {
            throw new RuntimeException("Impossible de copier {$sourcePath} vers le disque public.");
        }

        return $targetPath;
    }
}
