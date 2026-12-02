# Release Notes

## 2.01 (Android versionCode 114 · iOS build auto-set in Codemagic)

Sign up with email, and a fixed Apple button.

- **Sign up with email:** the Create account screen now has Phone / Email
  tabs for passengers, drivers and companies. Choosing Email sends a 6-digit
  code to the address; after entering it the user completes the usual
  registration form (the verified email is pre-filled and locked). Phone
  registration works exactly as before. Passengers who signed up by email
  still add a verified phone on the "Complete your profile" screen, like
  Google/Apple users.
- **Apple button:** the Sign in with Apple button on the login and sign-up
  screens showed an empty black circle; it now shows the Apple logo.
- **Server:** requires the API with `/auth/send-email-otp` and
  `/auth/verify-email-otp` deployed and real email sending enabled
  (`SMTP_MOCK=false` + Brevo/SMTP). Older app versions keep working.

### Store "What's New"

#### English (en)

**Google Play**

> You can now create an account with your email address. Bug fixes.

**App Store**

> New in 2.01
> • Create your account with your email address.
> • The Sign in with Apple button now shows the Apple logo correctly.
> • Bug fixes and improvements.

#### Albanian (sq)

**Google Play**

> Tani mund të krijoni llogari me adresën tuaj të email-it. Rregullime gabimesh.

**App Store**

> E re në 2.01
> • Krijoni llogarinë tuaj me adresën e email-it.
> • Butoni "Hyr me Apple" tani e shfaq saktë logon e Apple.
> • Rregullime gabimesh dhe përmirësime.

#### Spanish (es)

**Google Play**

> Ahora puedes crear tu cuenta con tu correo electrónico. Corrección de errores.

**App Store**

> Novedades en la 2.01
> • Crea tu cuenta con tu correo electrónico.
> • El botón "Iniciar sesión con Apple" ahora muestra correctamente el logo de Apple.
> • Corrección de errores y mejoras.

#### French (fr)

**Google Play**

> Vous pouvez désormais créer un compte avec votre adresse e-mail. Corrections de bugs.

**App Store**

> Nouveautés de la 2.01
> • Créez votre compte avec votre adresse e-mail.
> • Le bouton « Se connecter avec Apple » affiche désormais correctement le logo Apple.
> • Corrections de bugs et améliorations.

#### Turkish (tr)

**Google Play**

> Artık e-posta adresinizle hesap oluşturabilirsiniz. Hata düzeltmeleri.

**App Store**

> 2.01'de yenilikler
> • Hesabınızı e-posta adresinizle oluşturun.
> • "Apple ile Giriş Yap" düğmesi artık Apple logosunu doğru gösteriyor.
> • Hata düzeltmeleri ve iyileştirmeler.

## 2.00 (Android versionCode 113 · iOS build auto-set in Codemagic)

Taximeter and GPS accuracy, security hardening, and an admin-configurable
first-ride offer.

- **Taximeter:** the driver's meter now counts distance during the ride (it
  stayed at 0.00 km before). The final fare uses the real ride time and the
  server-recorded GPS route, ignoring GPS jitter, inaccurate fixes and fake
  (mock) locations. The meter keeps its distance if the app is reopened
  mid-ride.
- **iOS background GPS:** location keeps updating while a taxi waits at a
  light or the app is in the background; drivers are asked for "Always"
  location when going online.
- **First-ride offer:** set from the dashboard (free or N % off, max in-city
  distance). Each phone/email/Google/Apple account gets it once, even after
  deleting and re-creating the account. The passenger banner shows the
  current offer.
- **Security & money:** fares can't be edited after payment; accept /
  complete / cancel can't run twice at once; Google/Apple sign-in only links
  verified emails; whole-API rate limiting per real client IP; private,
  expiring links for driver documents; secure OTP codes and share links;
  dashboard login no longer stores tokens in the browser.
- **Contracts with the platform:** the admin chooses per company (and per solo
  driver) a subscription or a commission % of every ride. New companies start
  without a contract until it is agreed. Company drivers always get their
  agreed % of the fare; the platform's commission and the card fee come out of
  the company's share. The card fee (default 10 %) is editable by the admin
  and applies to every contract. Commission balances and payments are tracked
  in the dashboard and the app.

### Store "What's New"

#### English (en)

**Google Play**

> More accurate taximeter and GPS, improved security, and bug fixes.

**App Store**

> New in 2.00
> • More accurate taximeter: distance and time are measured precisely during the ride.
> • GPS keeps tracking reliably in the background and while waiting at lights.
> • A gift on your first ride inside the city — applied automatically.
> • Security improvements and bug fixes.

#### Albanian (sq)

**Google Play**

> Taksimetër dhe GPS më të saktë, siguri më e mirë dhe rregullime gabimesh.

**App Store**

> E re në 2.00
> • Taksimetër më i saktë: distanca dhe koha maten saktë gjatë udhëtimit.
> • GPS-i vazhdon të gjurmojë me besueshmëri në sfond dhe gjatë pritjes në semafor.
> • Dhuratë në udhëtimin e parë brenda qytetit — aplikohet automatikisht.
> • Përmirësime sigurie dhe rregullime gabimesh.

#### Spanish (es)

**Google Play**

> Taxímetro y GPS más precisos, mayor seguridad y corrección de errores.

**App Store**

> Novedades en la 2.00
> • Taxímetro más preciso: la distancia y el tiempo se miden con exactitud durante el viaje.
> • El GPS sigue funcionando de forma fiable en segundo plano y en los semáforos.
> • Un regalo en tu primer viaje dentro de la ciudad — se aplica automáticamente.
> • Mejoras de seguridad y corrección de errores.

#### French (fr)

**Google Play**

> Taximètre et GPS plus précis, sécurité renforcée et corrections de bugs.

**App Store**

> Nouveautés de la 2.00
> • Taximètre plus précis : la distance et le temps sont mesurés avec exactitude pendant la course.
> • Le GPS continue de fonctionner de manière fiable en arrière-plan et aux feux rouges.
> • Un cadeau pour votre première course en ville — appliqué automatiquement.
> • Améliorations de sécurité et corrections de bugs.

#### Turkish (tr)

**Google Play**

> Daha doğru taksimetre ve GPS, gelişmiş güvenlik ve hata düzeltmeleri.

**App Store**

> 2.00'da yenilikler
> • Daha doğru taksimetre: yolculuk boyunca mesafe ve süre hassas şekilde ölçülür.
> • GPS arka planda ve trafik ışıklarında beklerken güvenilir şekilde çalışmaya devam eder.
> • Şehir içi ilk yolculuğunuza hediye — otomatik uygulanır.
> • Güvenlik iyileştirmeleri ve hata düzeltmeleri.

## 1.99 (Android versionCode 112 · iOS build auto-set in Codemagic)

Passengers who sign in with Google or Apple (or whose account has no verified
phone or a placeholder name like "Apple User") now see a required **Complete
your profile** screen: real first and last name plus a phone number verified by
SMS, before they can use the app. Phone-registered users who were stuck on the
"Add your email" screen can now skip it for now or log out. Both screens have a
log-out link. Also includes the fix for company screens whose header sat under
the iOS status bar (promo codes, messages, intercity routes).

### Store "What's New"

#### English (en)

**Google Play**

> Simpler account setup with phone verification, and bug fixes.

**App Store**

> New in 1.99
> • Complete your profile with your name and a verified phone number so drivers can reach you.
> • Adding an email can now be skipped.
> • Bug fixes and improvements.

#### Albanian (sq)

**Google Play**

> Konfigurim më i thjeshtë i llogarisë me verifikim të numrit, si dhe rregullime gabimesh.

**App Store**

> E re në 1.99
> • Plotësoni profilin me emrin dhe numrin e verifikuar që shoferët t'ju kontaktojnë.
> • Shtimi i email-it tani mund të kalohet për më vonë.
> • Rregullime gabimesh dhe përmirësime.

#### Spanish (es)

**Google Play**

> Configuración de cuenta más sencilla con verificación del teléfono y corrección de errores.

**App Store**

> Novedades en la 1.99
> • Completa tu perfil con tu nombre y un teléfono verificado para que los conductores puedan contactarte.
> • Ahora puedes omitir añadir el email.
> • Corrección de errores y mejoras.

#### French (fr)

**Google Play**

> Configuration du compte simplifiée avec vérification du téléphone, et corrections de bugs.

**App Store**

> Nouveautés de la 1.99
> • Complétez votre profil avec votre nom et un numéro vérifié pour que les chauffeurs puissent vous joindre.
> • L'ajout de l'email peut désormais être reporté.
> • Corrections de bugs et améliorations.

#### Turkish (tr)

**Google Play**

> Telefon doğrulamalı daha basit hesap kurulumu ve hata düzeltmeleri.

**App Store**

> 1.99'da yenilikler
> • Sürücülerin size ulaşabilmesi için profilinizi adınız ve doğrulanmış telefon numaranızla tamamlayın.
> • E-posta ekleme artık atlanabilir.
> • Hata düzeltmeleri ve iyileştirmeler.

## 1.98 (Android versionCode 111 · iOS build auto-set in Codemagic)

Admin panel in the app gets a **Rides** screen (Profile → Rides, or "View all
rides" on the Dashboard) with status filters, a TEST badge for demo / App
Review bookings, the IP and device each booking came from, and who cancelled
it. Rides cancelled automatically because no driver was found now say
"System (automatic)" instead of "Driver". The app sends its platform
(e.g. "ios 18.1") so admins can see which device signed in. Fixes screens
that showed raw text keys (e.g. the admin tariff editor title, promo code
form, Android location-permission buttons).

Backend (PR #24) must be deployed with its migration before this build.

### Store "What's New"

#### English (en)

**Google Play**

> Clearer cancellation info on your rides, admin improvements and bug fixes.

**App Store**

> New in 1.98
> • Rides cancelled because no driver was available now show as cancelled by the system.
> • Improvements for administrators.
> • Bug fixes and missing translations.

#### Albanian (sq)

**Google Play**

> Informacion më i qartë për anulimet e udhëtimeve, përmirësime për administratorët dhe rregullime gabimesh.

**App Store**

> E re në 1.98
> • Udhëtimet e anuluara sepse nuk kishte shofer të lirë tani shfaqen si të anuluara nga sistemi.
> • Përmirësime për administratorët.
> • Rregullime gabimesh dhe përkthime që mungonin.

#### Spanish (es)

**Google Play**

> Información más clara sobre las cancelaciones de viajes, mejoras para administradores y corrección de errores.

**App Store**

> Novedades en la 1.98
> • Los viajes cancelados por falta de conductores ahora aparecen como cancelados por el sistema.
> • Mejoras para administradores.
> • Corrección de errores y traducciones que faltaban.

#### French (fr)

**Google Play**

> Informations plus claires sur l'annulation des courses, améliorations pour les administrateurs et corrections de bugs.

**App Store**

> Nouveautés de la 1.98
> • Les courses annulées faute de chauffeur disponible apparaissent désormais comme annulées par le système.
> • Améliorations pour les administrateurs.
> • Corrections de bugs et traductions manquantes.

#### Turkish (tr)

**Google Play**

> Yolculuk iptalleri hakkında daha net bilgi, yöneticiler için iyileştirmeler ve hata düzeltmeleri.

**App Store**

> 1.98'de yenilikler
> • Müsait sürücü olmadığı için iptal edilen yolculuklar artık sistem tarafından iptal edildi olarak gösteriliyor.
> • Yöneticiler için iyileştirmeler.
> • Hata düzeltmeleri ve eksik çeviriler.

## 1.97 (Android versionCode 110 · iOS build auto-set in Codemagic)

Fixes driver balances that could go negative after a payout. The admin
"Driver payouts" screen now shows an overpaid driver's balance in red as
"Driver owes", shows how much can be paid out right now (card-paid rides
only), and caps payouts at that amount. The server-side fix ships with the
API deploy; drivers and passengers see no change in the app.

### Store "What's New"

#### English (en)

**Google Play**

> Improvements to driver wallet balances and payouts, plus bug fixes.

**App Store**

> New in 1.97
> • More accurate driver wallet balances and payouts.
> • Bug fixes and stability improvements.

#### Albanian (sq)

**Google Play**

> Përmirësime në bilancet dhe pagesat e portofolit të shoferëve, si dhe rregullime gabimesh.

**App Store**

> E re në 1.97
> • Bilance dhe pagesa më të sakta në portofolin e shoferëve.
> • Rregullime gabimesh dhe përmirësime të qëndrueshmërisë.

#### Spanish (es)

**Google Play**

> Mejoras en los saldos y pagos de la billetera de los conductores, y corrección de errores.

**App Store**

> Novedades en la 1.97
> • Saldos y pagos más precisos en la billetera de los conductores.
> • Corrección de errores y mejoras de estabilidad.

#### French (fr)

**Google Play**

> Améliorations des soldes et des versements du portefeuille des chauffeurs, et corrections de bugs.

**App Store**

> Nouveautés de la 1.97
> • Soldes et versements plus précis dans le portefeuille des chauffeurs.
> • Corrections de bugs et améliorations de stabilité.

#### Turkish (tr)

**Google Play**

> Sürücü cüzdanı bakiyeleri ve ödemelerinde iyileştirmeler ile hata düzeltmeleri.

**App Store**

> 1.97'de yenilikler
> • Sürücü cüzdanında daha doğru bakiyeler ve ödemeler.
> • Hata düzeltmeleri ve kararlılık iyileştirmeleri.

## 1.96 (Android versionCode 109 · iOS build auto-set in Codemagic)

Adds an **"Offers & reminders"** switch on the client profile so passengers can
turn off promotional notifications (free first ride, "we miss you", weekend
offers) while still receiving every ride notification. Pairs with the new
server-side automatic notifications (already live on the API).

### Store "What's New"

#### English (en)

**Google Play**

> New: control your notifications. Turn "Offers & reminders" on or off from your profile — ride updates always keep coming.

**App Store**

> New in 1.96
> • New "Offers & reminders" switch in your profile.
> • Choose whether to receive offers and reminders — ride updates are always sent.
> • Stability improvements.

#### Albanian (sq)

**Google Play**

> E re: kontrollo njoftimet. Aktivizo ose çaktivizo "Oferta dhe kujtesa" nga profili — njoftimet për udhëtimet vijnë gjithmonë.

**App Store**

> E re në 1.96
> • Çelës i ri "Oferta dhe kujtesa" në profil.
> • Zgjidh nëse dëshiron të marrësh oferta dhe kujtesa — njoftimet për udhëtimet dërgohen gjithmonë.
> • Përmirësime të qëndrueshmërisë.

#### Spanish (es)

**Google Play**

> Nuevo: controla tus notificaciones. Activa o desactiva "Ofertas y recordatorios" desde tu perfil — las novedades de tus viajes siempre llegan.

**App Store**

> Novedades en la 1.96
> • Nuevo interruptor "Ofertas y recordatorios" en tu perfil.
> • Elige si quieres recibir ofertas y recordatorios — las novedades de tus viajes siempre se envían.
> • Mejoras de estabilidad.

#### French (fr)

**Google Play**

> Nouveau : gérez vos notifications. Activez ou désactivez « Offres et rappels » depuis votre profil — les notifications de course arrivent toujours.

**App Store**

> Nouveautés de la 1.96
> • Nouvel interrupteur « Offres et rappels » dans votre profil.
> • Choisissez de recevoir ou non les offres et rappels — les notifications de course sont toujours envoyées.
> • Améliorations de stabilité.

#### Turkish (tr)

**Google Play**

> Yeni: bildirimlerinizi yönetin. Profilinizden "Teklifler ve hatırlatmalar"ı açıp kapatın — yolculuk bildirimleri her zaman gelir.

**App Store**

> 1.96'da yenilikler
> • Profilinizde yeni "Teklifler ve hatırlatmalar" anahtarı.
> • Teklif ve hatırlatma almak isteyip istemediğinizi seçin — yolculuk bildirimleri her zaman gönderilir.
> • Kararlılık iyileştirmeleri.

### App Store — combined text (use this on iOS)

iOS users are jumping straight from 1.92 to 1.96 (the hardcoded iOS version
in Info.plist kept 1.93–1.95 from shipping), so the App Store "What's New"
covers everything since 1.92. Google Play keeps the short 1.96 text above.

#### Albanian (sq)

> E re në 1.96
> • Udhëtimi yt i parë brenda qytetit tani është FALAS. Vlen për udhëtime të shkurtra brenda qytetit dhe aplikohet automatikisht.
> • Çelës i ri "Oferta dhe kujtesa" në profil: zgjidh nëse do të marrësh oferta dhe kujtesa. Njoftimet për udhëtimet dërgohen gjithmonë.
> • Shto një ndalesë duke trokitur hartën, pa e humbur destinacionin.
> • Minimizo panelin e destinacionit për të zgjedhur një vend në hartë, pastaj rihape për konfirmim.
> • Harta e ndarjes së udhëtimit nuk zhduket më pas disa sekondash.
> • Shoferët qëndrojnë online edhe pas humbjes së sinjalit, pa pasur nevojë të rihapin aplikacionin.
> • Rregulluam rastin kur pasagjerët ngeleshin te "duke kërkuar shofer".
> • Përmirësime të qëndrueshmërisë.

#### English (en)

> New in 1.96
> • Your first in-city ride is now FREE. It applies to short trips within the city and is added automatically.
> • New "Offers & reminders" switch in your profile: choose whether to get offers and reminders. Ride updates are always sent.
> • Add a stop by tapping the map without losing your destination.
> • Minimize the destination panel to pick a spot on the map, then reopen it to confirm.
> • The live-trip share map no longer disappears after a few seconds.
> • Drivers stay online reliably after network drops, with no need to restart the app.
> • Fixed passengers getting stuck on "searching for a driver".
> • Stability improvements.

#### Spanish (es)

> Novedades en la 1.96
> • Tu primer viaje dentro de la ciudad ahora es GRATIS. Válido para trayectos cortos en la ciudad y se aplica automáticamente.
> • Nuevo interruptor "Ofertas y recordatorios" en tu perfil: elige si quieres recibir ofertas y recordatorios. Las novedades de tus viajes siempre se envían.
> • Añade una parada tocando el mapa sin perder tu destino.
> • Minimiza el panel de destino para elegir un punto en el mapa y reábrelo para confirmar.
> • El mapa para compartir el viaje ya no desaparece a los pocos segundos.
> • Los conductores siguen en línea tras una caída de red, sin reiniciar la app.
> • Corregido: los pasajeros ya no se quedan atascados en "buscando conductor".
> • Mejoras de estabilidad.

#### French (fr)

> Nouveautés de la 1.96
> • Votre première course en ville est désormais GRATUITE. Valable pour les trajets courts en ville et appliquée automatiquement.
> • Nouvel interrupteur « Offres et rappels » dans votre profil : choisissez de recevoir ou non les offres et rappels. Les notifications de course sont toujours envoyées.
> • Ajoutez un arrêt en touchant la carte sans perdre votre destination.
> • Réduisez le panneau de destination pour choisir un point sur la carte, puis rouvrez-le pour confirmer.
> • La carte de partage du trajet ne disparaît plus après quelques secondes.
> • Les chauffeurs restent en ligne après une coupure réseau, sans redémarrer l'app.
> • Corrigé : les passagers ne restent plus bloqués sur « recherche d'un chauffeur ».
> • Améliorations de stabilité.

#### Turkish (tr)

> 1.96'da yenilikler
> • Şehir içi ilk yolculuğunuz artık ÜCRETSİZ. Kısa şehir içi yolculuklarda geçerlidir ve otomatik uygulanır.
> • Profilinizde yeni "Teklifler ve hatırlatmalar" anahtarı: teklif ve hatırlatma alıp almayacağınızı seçin. Yolculuk bildirimleri her zaman gönderilir.
> • Varış noktanızı kaybetmeden haritaya dokunarak durak ekleyin.
> • Varış noktası panelini küçültüp haritada bir nokta seçin, ardından onaylamak için yeniden açın.
> • Yolculuk paylaşım haritası artık birkaç saniye sonra kaybolmuyor.
> • Sürücüler ağ kesintisinden sonra uygulamayı yeniden başlatmadan çevrimiçi kalır.
> • Yolcuların "sürücü aranıyor" ekranında takılı kalması düzeltildi.
> • Kararlılık iyileştirmeleri.

### Internal changelog

- **Client profile:** "Offers & reminders" switch backed by
  `PATCH /auth/notification-preferences` (optimistic toggle, reverts on error).
  Translated in en/sq/fr/es/tr.
- **API (deployed separately):** automatic engagement notifications for drivers,
  companies and clients — see `TaxiAPI/src/engagement-notifications/`.
  Migration `CreateEngagementNotifications1779500000000`.

Builds on 1.95.

## 1.95 (Android versionCode 108 · iOS build auto-set in Codemagic)

Your **first in-city ride is now free** (previously 50% off). The offer applies
to short in-city trips; longer inter-city rides are not included. Drivers are
still paid in full — the platform covers the fare.

### Store "What's New"

#### English (en)

**Google Play**

> Even better welcome offer: your first in-city ride is now FREE (was 50% off). Just add your phone and book a short in-city trip — it's free automatically. Drivers are always paid in full.

**App Store**

> New in 1.95
> • Your first in-city ride is now FREE (previously 50% off).
> • Applies to short in-city trips; inter-city trips aren't included.
> • Add your phone, book, and it's applied automatically.

#### Albanian (sq)

**Google Play**

> Ofertë edhe më e mirë: udhëtimi yt i parë brenda qytetit tani është FALAS (më parë 50% zbritje). Shto numrin e telefonit dhe rezervo një udhëtim brenda qytetit — falas automatikisht. Shoferët paguhen gjithmonë plotësisht.

**App Store**

> E re në 1.95
> • Udhëtimi yt i parë brenda qytetit tani është FALAS (më parë 50% zbritje).
> • Vlen për udhëtime të shkurtra brenda qytetit; udhëtimet mes qyteteve nuk përfshihen.
> • Shto telefonin, rezervo, dhe aplikohet automatikisht.

#### Spanish (es)

**Google Play**

> Oferta de bienvenida aún mejor: tu primer viaje dentro de la ciudad ahora es GRATIS (antes 50% de descuento). Añade tu teléfono y reserva un viaje corto en la ciudad — gratis automáticamente. Los conductores siempre cobran el importe completo.

**App Store**

> Novedades en la 1.95
> • Tu primer viaje dentro de la ciudad ahora es GRATIS (antes 50% de descuento).
> • Válido para viajes cortos en la ciudad; los viajes entre ciudades no se incluyen.
> • Añade tu teléfono, reserva y se aplica automáticamente.

#### French (fr)

**Google Play**

> Offre de bienvenue encore meilleure : votre première course en ville est désormais GRATUITE (au lieu de -50%). Ajoutez votre téléphone et réservez un trajet en ville — gratuit automatiquement. Les chauffeurs sont toujours payés en totalité.

**App Store**

> Nouveautés de la 1.95
> • Votre première course en ville est désormais GRATUITE (au lieu de -50%).
> • Valable pour les trajets courts en ville ; les trajets entre villes ne sont pas inclus.
> • Ajoutez votre téléphone, réservez, et c'est appliqué automatiquement.

#### Turkish (tr)

**Google Play**

> Daha da iyi karşılama teklifi: şehir içi ilk yolculuğunuz artık ÜCRETSİZ (önceden %50 indirim). Telefonunuzu ekleyin ve kısa bir şehir içi yolculuk ayırtın — otomatik olarak ücretsiz. Sürücüler her zaman tam ücret alır.

**App Store**

> 1.95'te yenilikler
> • Şehir içi ilk yolculuğunuz artık ÜCRETSİZ (önceden %50 indirim).
> • Kısa şehir içi yolculuklar için geçerli; şehirler arası yolculuklar dahil değil.
> • Telefonunuzu ekleyin, ayırtın, otomatik uygulanır.

### Internal changelog

- **`rides.service.ts`:** first-ride promo changed from 50%-off-capped-€5 to a
  free ride, gated to in-city trips via distance (`FREE_FIRST_RIDE_MAX_KM`,
  default 10 km). `totalFare → 0`; platform absorbs the whole fare so the driver
  still earns the full amount. Fails closed on unknown/over-limit distance.
- **Copy (en/sq/fr/es/tr):** home banner, onboarding slide 4, and PayCash
  receipt label updated from "50% off" to "free in-city first ride".

Builds on 1.94.

## 1.94 (Android versionCode 107 · iOS build auto-set in Codemagic)

Fixes the live-trip share map that disappeared after a few seconds, lets you
add intermediate stops by tapping the map without losing your destination, and
adds a minimize button to the destination sheet so you can pick a spot on the
map and reopen to confirm.

### Store "What's New"

#### English (en)

**Google Play**

> Fixes: the live-trip share map no longer disappears after a few seconds; adding a stop by tapping the map no longer replaces your destination; and you can now minimize the destination panel to pick a spot on the map, then reopen to confirm.

**App Store**

> New in 1.94
> • Live-trip share map stays put instead of vanishing after a few seconds.
> • Add an intermediate stop by tapping the map — it no longer overwrites your destination.
> • Minimize the destination panel to choose a spot on the map, then reopen to confirm.

#### Albanian (sq)

**Google Play**

> Rregullime: harta e ndarjes së udhëtimit nuk zhduket më pas disa sekondash; shtimi i një ndalese duke trokitur hartën nuk e zëvendëson më destinacionin; dhe tani mund të minimizoni panelin e destinacionit për të zgjedhur një vend në hartë, pastaj ta rihapni për konfirmim.

**App Store**

> E re në 1.94
> • Harta e ndarjes së udhëtimit qëndron në vend, nuk zhduket pas disa sekondash.
> • Shto një ndalesë duke trokitur hartën — nuk e mbishkruan më destinacionin.
> • Minimizo panelin e destinacionit për të zgjedhur një vend në hartë, pastaj rihape për konfirmim.

#### Spanish (es)

**Google Play**

> Correcciones: el mapa para compartir el viaje ya no desaparece a los pocos segundos; añadir una parada tocando el mapa ya no reemplaza tu destino; y ahora puedes minimizar el panel de destino para elegir un punto en el mapa y reabrirlo para confirmar.

**App Store**

> Novedades en la 1.94
> • El mapa para compartir el viaje ya no desaparece a los pocos segundos.
> • Añade una parada tocando el mapa: ya no sobrescribe tu destino.
> • Minimiza el panel de destino para elegir un punto en el mapa y reábrelo para confirmar.

#### French (fr)

**Google Play**

> Corrections : la carte de partage du trajet ne disparaît plus après quelques secondes ; ajouter un arrêt en touchant la carte ne remplace plus votre destination ; et vous pouvez désormais réduire le panneau de destination pour choisir un point sur la carte, puis le rouvrir pour confirmer.

**App Store**

> Nouveautés de la 1.94
> • La carte de partage du trajet reste affichée au lieu de disparaître après quelques secondes.
> • Ajoutez un arrêt en touchant la carte — cela ne remplace plus votre destination.
> • Réduisez le panneau de destination pour choisir un point sur la carte, puis rouvrez-le pour confirmer.

#### Turkish (tr)

**Google Play**

> Düzeltmeler: yolculuk paylaşım haritası artık birkaç saniye sonra kaybolmuyor; haritaya dokunarak durak eklemek artık varış noktanızın yerine geçmiyor; ve artık varış noktası panelini küçültüp haritada bir nokta seçip, sonra onaylamak için yeniden açabilirsiniz.

**App Store**

> 1.94'te yenilikler
> • Yolculuk paylaşım haritası birkaç saniye sonra kaybolmak yerine yerinde kalır.
> • Haritaya dokunarak durak ekleyin — artık varış noktanızın üzerine yazmaz.
> • Varış noktası panelini küçültüp haritada bir nokta seçin, ardından onaylamak için yeniden açın.

### Internal changelog

- **Live-trip page (`legal/track.html`):** `renderUI` rebuilt `#main.innerHTML`
  (incl. the `#map` div) on every 5s poll, detaching Leaflet's container. Build
  the shell once, patch text values in place, reset map refs on any rebuild.
- **RideRequest map tap:** `handleMapPress` now routes a tap to the stop being
  added/edited when `editingStopIdx` is active, instead of always overwriting
  `dropoff` (which made stops replace the destination).
- **RideRequest sheet:** collapse/expand handle so the sheet can be minimized to
  pick a destination on the map, then reopened to confirm. New i18n keys.

Builds on 1.93.

## 1.93 (Android versionCode 106 · iOS build 31)

Reliability release: fixes drivers silently dropping offline after a network
blip, clients getting stuck on "searching for driver" when live events were
missed, and makes the first-ride 50% discount visible and correctly gated.

### Store "What's New"

#### English (en)

**Google Play**

> We fixed drivers unexpectedly appearing offline after a weak-signal moment, and passengers occasionally getting stuck on "searching for a driver." Your first-ride 50% discount now shows clearly on your receipt. Smoother, more reliable rides.

**App Store**

> New in 1.93
> • Drivers stay online reliably after network drops — no more restarting the app.
> • Fixed passengers getting stuck on "searching for a driver" when the trip had actually progressed.
> • Your first-ride 50% discount now shows clearly on the receipt.

#### Albanian (sq)

**Google Play**

> Rregulluam problemin ku shoferët dukeshin jashtë linje pas një sinjali të dobët, dhe pasagjerët herë-herë ngeleshin te "duke kërkuar shofer". Zbritja 50% për udhëtimin e parë tani shfaqet qartë në faturë. Udhëtime më të qeta e më të besueshme.

**App Store**

> E re në 1.93
> • Shoferët qëndrojnë online në mënyrë të besueshme pas ndërprerjeve të rrjetit — pa rinisur aplikacionin.
> • U rregullua ngecja e pasagjerëve te "duke kërkuar shofer" kur udhëtimi kishte vazhduar realisht.
> • Zbritja 50% për udhëtimin e parë tani shfaqet qartë në faturë.

#### Spanish (es)

**Google Play**

> Corregimos que los conductores aparecieran desconectados tras una mala señal y que los pasajeros a veces se quedaran en "buscando conductor". Tu 50% de descuento del primer viaje ahora se muestra claramente en el recibo. Viajes más fluidos y fiables.

**App Store**

> Novedades en la 1.93
> • Los conductores permanecen conectados de forma fiable tras cortes de red, sin reiniciar la app.
> • Corregido el bloqueo de pasajeros en "buscando conductor" cuando el viaje ya había avanzado.
> • Tu 50% de descuento del primer viaje ahora aparece claramente en el recibo.

#### French (fr)

**Google Play**

> Nous avons corrigé les chauffeurs apparaissant hors ligne après une coupure réseau et les passagers parfois bloqués sur « recherche d'un chauffeur ». Votre réduction de 50 % sur la première course s'affiche désormais clairement sur le reçu. Des trajets plus fluides et fiables.

**App Store**

> Nouveautés de la 1.93
> • Les chauffeurs restent connectés de façon fiable après une coupure réseau, sans redémarrer l'app.
> • Correction du blocage des passagers sur « recherche d'un chauffeur » alors que la course avait avancé.
> • Votre réduction de 50 % sur la première course s'affiche désormais clairement sur le reçu.

#### Turkish (tr)

**Google Play**

> Zayıf sinyal sonrası sürücülerin çevrimdışı görünmesini ve yolcuların bazen "sürücü aranıyor" ekranında takılmasını düzelttik. İlk yolculuk %50 indiriminiz artık makbuzda net görünüyor. Daha akıcı ve güvenilir yolculuklar.

**App Store**

> 1.93'te yenilikler
> • Sürücüler ağ kesintilerinden sonra uygulamayı yeniden başlatmadan güvenilir şekilde çevrimiçi kalır.
> • Yolcuların, yolculuk aslında ilerlemişken "sürücü aranıyor" ekranında takılması düzeltildi.
> • İlk yolculuk %50 indiriminiz artık makbuzda net görünüyor.

### Internal changelog

**Socket state recovery on reconnect (drivers + clients)**

- The server drops a driver from its geo index on every socket disconnect
  (Android Doze kills sockets constantly) and only re-adds them on
  `driver_online`, which the client never re-sent — so drivers silently went
  offline until an app restart. `socket.ts` now remembers the desired online
  state and re-emits `driver_online` on every (re)connect.
- socket.io does not replay events missed while disconnected, so a client that
  missed `ride_accepted`/`ride_completed` was stuck on "searching for driver."
  Added `socketService.onReconnect()` and an ActiveRideScreen re-sync (on
  reconnect and on app-foreground) that re-fetches the live ride, advances the
  status, or moves the client on if the ride finished while they were offline.

**First-ride discount visibility**

- The automatic first-ride 50% off (platform-absorbed; driver already receives
  the full pre-discount fare) was applied silently. The `ride_completed` payload
  and PayCash receipt now show a labeled "First-ride 50% off −€X" line plus a
  "Covered by TaxiMeIAfert" note. The home banner is now re-checked on focus so
  it disappears immediately after the first completed ride instead of lingering.

No schema changes. Builds on 1.92.

## 1.92 (Android versionCode 105 · iOS build 31)

Single-feature release: passengers who sign in with Google or Apple are now
asked to add and verify a phone number, so a driver always has a reachable
contact. Verification is a one-time SMS code, and clients are guided to add
their number before their first booking.

### Store "What's New"

#### English (en)

**Google Play**

> Signing in with Google or Apple? You'll now be asked to add and verify your phone number so your driver can reach you for pickups. It's a quick, one-time SMS code — and once verified you're ready to book.

**App Store**

> New in 1.92
> • Add your phone in seconds: if you sign in with Google or Apple, we'll now help you add and verify a phone number so your driver can always reach you.
> • Verification is a single SMS code, and you only do it once.
> • You'll be guided to add your number before your first booking.

#### Albanian (sq)

**Google Play**

> Hyni me Google ose Apple? Tani do t'ju kërkohet të shtoni dhe verifikoni numrin tuaj të telefonit që shoferi t'ju kontaktojë për marrjen. Është një kod i shpejtë SMS, vetëm një herë — dhe pasi ta verifikoni, jeni gati të rezervoni.

**App Store**

> E re në 1.92
> • Shtoni telefonin në pak sekonda: nëse hyni me Google ose Apple, tani ju ndihmojmë të shtoni dhe verifikoni një numër telefoni që shoferi t'ju gjejë gjithmonë.
> • Verifikimi është një kod i vetëm SMS, dhe e bëni vetëm një herë.
> • Do të udhëzoheni ta shtoni numrin para rezervimit të parë.

#### Spanish (es)

**Google Play**

> ¿Inicias sesión con Google o Apple? Ahora te pediremos que añadas y verifiques tu número de teléfono para que tu conductor pueda localizarte en la recogida. Es un código SMS rápido y de una sola vez; una vez verificado, ya puedes reservar.

**App Store**

> Novedades en la 1.92
> • Añade tu teléfono en segundos: si inicias sesión con Google o Apple, ahora te ayudamos a añadir y verificar un número para que tu conductor siempre pueda localizarte.
> • La verificación es un único código SMS, y solo se hace una vez.
> • Te guiaremos para añadir tu número antes de tu primera reserva.

#### French (fr)

**Google Play**

> Vous vous connectez avec Google ou Apple ? Nous vous demanderons désormais d'ajouter et de vérifier votre numéro de téléphone pour que votre chauffeur puisse vous joindre lors de la prise en charge. C'est un code SMS rapide et unique — une fois vérifié, vous pouvez réserver.

**App Store**

> Nouveautés de la 1.92
> • Ajoutez votre téléphone en quelques secondes : si vous vous connectez avec Google ou Apple, nous vous aidons désormais à ajouter et vérifier un numéro pour que votre chauffeur puisse toujours vous joindre.
> • La vérification se fait avec un seul code SMS, une seule fois.
> • Vous serez guidé pour ajouter votre numéro avant votre première réservation.

#### Turkish (tr)

**Google Play**

> Google veya Apple ile mi giriş yapıyorsunuz? Sürücünüzün sizi alırken ulaşabilmesi için artık telefon numaranızı ekleyip doğrulamanız istenecek. Hızlı ve tek seferlik bir SMS kodudur — doğruladıktan sonra yolculuk ayırtmaya hazırsınız.

**App Store**

> 1.92'de yenilikler
> • Telefonunuzu saniyeler içinde ekleyin: Google veya Apple ile giriş yaparsanız, sürücünüzün size her zaman ulaşabilmesi için bir numara ekleyip doğrulamanıza yardımcı oluyoruz.
> • Doğrulama tek bir SMS kodudur ve yalnızca bir kez yapılır.
> • İlk rezervasyonunuzdan önce numaranızı eklemeniz için yönlendirileceksiniz.

### Internal changelog

**New: phone capture for Google/Apple sign-ins**

- Google and Apple logins never return a phone number, so those clients
  previously had no reachable contact and could still book. They are now
  required to add and verify one.
- **Backend:** new authenticated `POST /auth/attach-phone` (OTP-verified;
  guards against a number already linked to another account). `requestRide()`
  now rejects clients without a verified phone using a stable `PHONE_REQUIRED`
  code. No schema changes, no data migration — existing rows are only updated
  in place.
- **Mobile:** new `AddPhoneScreen` (enter phone → SMS code), reached both
  proactively (a home-screen nudge for clients with no number) and reactively
  (booking routes there instead of showing an error). Localized in all five
  languages (en/sq/es/fr/tr).

No other functional changes — 1.92 builds on 1.91.
