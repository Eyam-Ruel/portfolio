<?php

namespace App\Services;

use GdImage;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

/**
 * Enregistre les images envoyées depuis l'administration en WebP, redimensionnées pour le web.
 * Le réencodage supprime aussi les métadonnées (EXIF, GPS) et tout contenu caché dans le fichier.
 */
class ImageStorage
{
    /**
     * Largeur maximale enregistrée : au-delà, l'image est réduite en gardant ses proportions.
     */
    public const MAX_WIDTH = 1600;

    private const QUALITY = 80;

    private const DISK = 'public';

    /**
     * @return array{path: string, width: int, height: int}
     *
     * @throws RuntimeException si l'image ne peut pas être décodée ou encodée.
     */
    public function store(UploadedFile $file, string $directory): array
    {
        $image = @imagecreatefromstring((string) file_get_contents($file->getRealPath()));

        if (! $image instanceof GdImage) {
            throw new RuntimeException("L'image n'a pas pu être lue.");
        }

        $image = $this->resized($image);
        $width = imagesx($image);
        $height = imagesy($image);

        ob_start();
        $encoded = imagewebp($image, null, self::QUALITY);
        $contents = (string) ob_get_clean();

        if (! $encoded || $contents === '') {
            throw new RuntimeException("L'image n'a pas pu être convertie en WebP.");
        }

        $path = trim($directory, '/').'/'.Str::random(32).'.webp';

        if (! Storage::disk(self::DISK)->put($path, $contents)) {
            throw new RuntimeException("L'image n'a pas pu être enregistrée.");
        }

        return ['path' => $path, 'width' => $width, 'height' => $height];
    }

    public function delete(?string $path): void
    {
        if ($path !== null) {
            Storage::disk(self::DISK)->delete($path);
        }
    }

    public static function url(?string $path): ?string
    {
        return $path === null ? null : Storage::disk(self::DISK)->url($path);
    }

    private function resized(GdImage $image): GdImage
    {
        imagepalettetotruecolor($image);
        imagealphablending($image, false);
        imagesavealpha($image, true);

        if (imagesx($image) <= self::MAX_WIDTH) {
            return $image;
        }

        $resized = imagescale($image, self::MAX_WIDTH);

        if (! $resized instanceof GdImage) {
            throw new RuntimeException("L'image n'a pas pu être redimensionnée.");
        }

        imagealphablending($resized, false);
        imagesavealpha($resized, true);

        return $resized;
    }
}
