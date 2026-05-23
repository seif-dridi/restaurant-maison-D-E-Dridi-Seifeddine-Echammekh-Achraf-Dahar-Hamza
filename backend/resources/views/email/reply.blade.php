<!DOCTYPE html>
<html lang="fr">

<head>
    <meta charset="UTF-8">
    <title>Maison D&E</title>
</head>

<body style="
    margin:0;
    padding:40px 20px;
    background:#f4f6f9;
    font-family:Arial,sans-serif;
">

    <div style="
        max-width:700px;
        margin:auto;
        background:#ffffff;
        border-radius:22px;
        overflow:hidden;
        box-shadow:0 10px 40px rgba(0,0,0,0.10);
    ">

      
        <div style="
            background:linear-gradient(135deg,#fea116,#ffb347);
            padding:35px 30px;
            text-align:center;
        ">

            
            <img
                src="{{ asset('image1.png') }}"
                alt="Maison D&E"
                style="
                    width:90px;
                    height:90px;
                    object-fit:cover;
                    border-radius:50%;
                    border:4px solid white;
                    background:white;
                    margin-bottom:15px;
                "
            >

            <h1 style="
                margin:0;
                color:white;
                font-size:34px;
                font-weight:700;
                letter-spacing:1px;
            ">
                Maison D&E
            </h1>

            <p style="
                color:white;
                margin-top:10px;
                font-size:15px;
                opacity:0.95;
            ">
                Premium Restaurant Experience
            </p>

        </div>

      
        <div style="padding:40px 35px;">

            <h2 style="
                color:#0f172b;
                margin-top:0;
                margin-bottom:25px;
            ">
                Bonjour {{ $messageData->name }},
            </h2>

            <!-- CLIENT MESSAGE -->
            <div style="
                background:#f8f9fa;
                border-left:5px solid #0f172b;
                border-radius:14px;
                padding:22px;
                margin-bottom:30px;
            ">

                <h3 style="
                    margin-top:0;
                    color:#0f172b;
                    font-size:18px;
                ">
                    Votre message
                </h3>

                <p style="
                    margin:0;
                    color:#555;
                    line-height:1.9;
                    font-size:15px;
                ">
                    {{ $messageData->message }}
                </p>

            </div>

           
            <div style="
                background:#fff8ef;
                border-left:5px solid #fea116;
                border-radius:14px;
                padding:22px;
            ">

                <h3 style="
                    margin-top:0;
                    color:#fea116;
                    font-size:18px;
                ">
                    Réponse de Maison D&E
                </h3>

                <p style="
                    margin:0;
                    color:#333;
                    line-height:1.9;
                    font-size:15px;
                ">
                    {{ $messageData->response }}
                </p>

            </div>

            <p style="
                margin-top:35px;
                color:#666;
                line-height:1.8;
                font-size:14px;
            ">
                Merci de faire confiance à
                <strong style="color:#fea116;">
                    Maison D&E
                </strong>.
            </p>

        </div>

        <div style="
            background:#fafafa;
            padding:22px;
            text-align:center;
            border-top:1px solid #eee;
        ">

            <p style="
                margin:0;
                color:#777;
                font-size:13px;
            ">
                © {{ date('Y') }} Maison D&E — Tous droits réservés
            </p>

        </div>

    </div>

</body>
</html>