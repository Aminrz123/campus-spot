-- Kør filen én gang, efter at du har oprettet spots-tabellen som beskrevet i README.md.
-- Koordinaterne bygger på adresse- og steddata.
insert into public.spots (title, hours, latitude, longitude, is_fixed) values
  ('AAU København – Sydhavnen', 'A. C. Meyers Vænge 15, København

Hovedindgang man.–fre. 07.00–17.00. Uden for åbningstiden kræves AAUcard. Gæsteadgang til studiepladser er ikke bekræftet.', 55.650467, 12.542926, true),
  ('AU Library – Emdrup', 'Tuborgvej 164, København

Man.–tors. 09.00–17.00, fre. 09.00–15.00. AU-studerende og ansatte kan bruge nøglekort uden for normal åbningstid.', 55.7217, 12.543237, true),
  ('CBS Bibliotek – Solbjerg Plads', 'Solbjerg Plads 3, Frederiksberg

Åbent for alle man.–fre. 07.30–18.00, weekend og helligdage 08.00–18.00. CBS-studerende har døgnadgang med adgangskode.', 55.681549, 12.530452, true),
  ('Den Sorte Diamant', 'Søren Kierkegaards Plads 1, København

Offentlige studiepladser. Ugen 30. november–6. december: man.–fre. 08.00–20.00, lør. 09.00–18.00, søn. 10.00–16.00. Gammel Læsesal har egne regler.', 55.6735475, 12.5828571, true),
  ('DTU Bibliotek – Lyngby', 'Anker Engelunds Vej 1, Kongens Lyngby

Bygning 101. Åbent for alle man.–fre. 09.00–18.00, weekend og helligdage normalt 12.00–16.00. DTU-kort og kode giver normalt døgnadgang. Julelukket 24. december–3. januar.', 55.786896, 12.5232441, true),
  ('EK Baltorpvej', 'Baltorpvej 20A, Ballerup

Bygningens åbningstid er ikke offentliggjort. Telefon man.–fre. 09.00–14.00.', 55.731034, 12.351764, true),
  ('EK Firskovvej', 'Firskovvej 18, Kongens Lyngby

Man.–fre. 07.30–16.00. Uden for åbningstid kræves JustIN Mobile.', 55.770349, 12.51404, true),
  ('EK Frederikkevej', 'Frederikkevej 8-10, Hellerup

Man.–fre. 08.00–15.00 og 16.00–21.00. Lukket i weekender og på helligdage.', 55.730652, 12.578415, true),
  ('EK Guldbergsgade', 'Guldbergsgade 29N, København

Man.–fre. 07.00–22.00, weekend 10.00–22.00. Studiekort kræves. Eksamensperiode til og med 22. januar 2027: man.–fre. 07.00–02.00, weekend 10.00–22.00. Weekendindgang gennem cykelkælderen.', 55.691513, 12.555128, true),
  ('EK Landemærket', 'Landemærket 11, København

Man.–fre. 07.30–16.00. Uden for åbningstid kræves JustIN Mobile.', 55.681934, 12.576096, true),
  ('EK Lygten 16', 'Lygten 16, København

Man.–fre. 07.00–22.00, weekend 08.00–22.00. Studiekort kræves. Eksamensperiode til og med 22. januar 2027: man.–fre. 07.00–02.00, weekend 10.00–22.00.', 55.706363, 12.539171, true),
  ('EK Milnersvej', 'Milnersvej 48, Hillerød

Man.–fre. 07.00–22.00, weekend 10.00–22.00. Studiekort kræves. Eksamensperiode til og med 22. januar 2027: man.–fre. 07.00–02.00, weekend 10.00–22.00.', 55.920765, 12.291219, true),
  ('EK Minervavej', 'Minervavej 1, Rønne

Bygningens åbningstid er ikke bekræftet. Reception/telefon man.–tors. 08.00–15.30, fre. 08.00–14.00.', 55.106578, 14.712936, true),
  ('EK Nansensgade', 'Nansensgade 19, København

Man.–fre. 07.30–16.00. Uden for åbningstid kræves JustIN Mobile. Uden for normal åbningstid kan man kun studere i Student Loungen.', 55.681994, 12.562645, true),
  ('EK Peder Oxes Allé', 'Peder Oxes Allé 2, Hillerød

Man.–fre. 07.30–16.00. Uden for åbningstid kræves JustIN Mobile.', 55.91919, 12.283898, true),
  ('EK Prinsesse Charlottes Gade', 'Prinsesse Charlottes Gade 38, København

Man.–fre. 07.00–22.00, weekend 10.00–22.00. Studiekort kræves. Eksamensperiode til og med 22. januar 2027: man.–fre. 07.00–02.00, weekend 10.00–22.00.', 55.69446, 12.55086, true),
  ('EK Slotsarkaderne', 'Slotsarkaderne 140, Hillerød

Man.–fre. 07.30–16.00. Uden for åbningstid kræves JustIN Mobile.', 55.92913, 12.298498, true),
  ('IT-Universitetet i København', 'Rued Langgaards Vej 7, København

ITU-studiekort giver adgang uden for normal åbningstid. Gæsteadgang til studiepladser og bygningstider er ikke bekræftet.', 55.659886, 12.591235, true),
  ('Københavns Hovedbibliotek', 'Krystalgade 15, København

Offentlige studiepladser på etagen LÆR. Se dagens åbningstider på bibliotek.kk.dk/hovedbiblioteket.', 55.680876, 12.573653, true),
  ('KU Bibliotek – Frederiksberg', 'Dyrlægevej 10, Frederiksberg

Uden KU-kort man.–fre. 10.00–16.00. Med KU-kort 08.00–20.00 alle dage i ugen 30. november–6. december. Tjek KU’s aktuelle kalender.', 55.679073, 12.54134, true),
  ('KU Bibliotek – Nørre Campus', 'Nørre Allé 49, København

Ugen 30. november–6. december: man.–tors. 08.00–21.00, fre. 08.00–18.00, weekend 10.00–17.00. Tjek KU’s kalender for aktuelle tider.', 55.697235, 12.561239, true),
  ('KU Bibliotek – Søndre Campus', 'Karen Blixens Plads 7, København

Ugen 30. november–6. december: man.–tors. 08.00–20.00, fre. 08.00–18.00, weekend lukket. Tjek KU’s kalender for aktuelle tider.', 55.66188, 12.589831, true),
  ('KU Biblioteksservice – City Campus', 'Øster Farimagsgade 5, København

CSS, bygning 7. Biblioteksservice man.–fre. 10.00–15.00 i ugen 30. november–6. december. KU’s kalender viser aktuelle tider.', 55.6873, 12.570653, true),
  ('Roskilde Universitetsbibliotek', 'Universitetsvej 1, Roskilde

Man.–fre. 08.00–15.00 uden kort eller kode. Med kort eller kode alle dage 08.00–24.00. Besøgende kan få en kode i Informationen.', 55.651687, 12.13666, true);
