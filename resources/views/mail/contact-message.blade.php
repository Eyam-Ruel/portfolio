{{--
    Gabarit HTML volontairement sans Markdown : le texte du visiteur est seulement échappé,
    pour qu'il ne puisse pas glisser de faux liens ou d'images de pistage dans le mail.
--}}
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Nouveau message depuis le portfolio</title>
</head>
<body style="margin: 0; padding: 24px; background-color: #ddffec; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #033b03;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 570px; margin: 0 auto; background-color: #ffffff; border-radius: 16px;">
        <tr>
            <td style="padding: 32px;">
                <h1 style="margin: 0 0 24px; font-size: 20px; color: #0d5e1e;">Nouveau message depuis le portfolio</h1>

                <p style="margin: 0 0 4px; font-size: 15px;"><strong>Nom :</strong> {{ $contactMessage->name }}</p>
                <p style="margin: 0 0 4px; font-size: 15px;"><strong>E-mail :</strong> {{ $contactMessage->email }}</p>
                <p style="margin: 0 0 24px; font-size: 15px;"><strong>Objet :</strong> {{ $contactMessage->subject }}</p>

                <div style="padding: 16px; border-left: 4px solid #29d129; background-color: #f4fff9; font-size: 15px; line-height: 1.5; color: #247724;">
                    {!! nl2br(e($contactMessage->message), false) !!}
                </div>

                <p style="margin: 24px 0 0; font-size: 14px; color: #247724;">Répondez directement à ce mail pour écrire à {{ $contactMessage->name }}.</p>
            </td>
        </tr>
    </table>
</body>
</html>
