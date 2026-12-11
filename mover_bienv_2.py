import json

db = json.loads(open('www/data/db-master.js', encoding='utf-8').read().replace('const db_master = ', '').strip().rstrip(';'))

movimientos = [
    # timeshare_club (18)
    ("We're not a timeshare; we're a residential", "timeshare_club"),
    ("With our points you can choose when", "timeshare_club"),
    ("The club allows you to enjoy partner hotels", "timeshare_club"),
    ("The points are flexible and don't expire", "timeshare_club"),
    ("You can use your points in high or low", "timeshare_club"),
    ("Our club gives you preferential access", "timeshare_club"),
    ("Being part of the club is a membership", "timeshare_club"),
    ("The difference is that you're not tied", "timeshare_club"),
    ("You can exchange your points for nights", "timeshare_club"),
    ("The club has over a hundred", "timeshare_club"),
    ("We have a personalized customer service", "timeshare_club"),
    ("Your points are managed from an app", "timeshare_club"),
    ("You can also gift nights to family", "timeshare_club"),
    ("The club gives you benefits at restaurants", "timeshare_club"),
    ("There is no obligation to travel every year", "timeshare_club"),
    ("Nowadays many families prefer this model", "timeshare_club"),
    ("The important thing is that your investment", "timeshare_club"),
    ("The club is ideal for those who love", "timeshare_club"),
    # presentacion_guia (20)
    ("Good morning, my name is [Name] and I will be your guide", "presentacion_guia"),
    ("Welcome aboard, we are happy to have you here", "presentacion_guia"),
    ("Let me introduce you to our work team", "presentacion_guia"),
    ("I have 5 years of experience", "presentacion_guia"),
    ("I am here to make sure you have an amazing day", "presentacion_guia"),
    ("Let me explain how today is going to work", "presentacion_guia"),
    ("Please pay attention to the safety instructions", "presentacion_guia"),
    ("Does anyone have any questions before we start", "presentacion_guia"),
    ("If you need anything, don't hesitate to call me", "presentacion_guia"),
    ("Today we will learn about local history", "presentacion_guia"),
    ("We are in contact with the base", "presentacion_guia"),
    ("This is the assistant who will accompany you", "presentacion_guia"),
    ("We are a certified team, passionate", "presentacion_guia"),
    ("My goal is for you to take away an unforgettable", "presentacion_guia"),
    ("Before we start, let's get to know each other", "presentacion_guia"),
    ("On behalf of the company, I give you the warmest", "presentacion_guia"),
    ("I thank you for your trust in choosing us", "presentacion_guia"),
    ("We will be divided into two groups", "presentacion_guia"),
    ("Please check that you have all your gear", "presentacion_guia"),
    ("We are going to have a great time", "presentacion_guia"),
]

moved = 0
for item in db:
    if item.get('c') != 'bienvenida':
        continue
    texto = item['n']
    for prefix, nueva_cat in movimientos:
        if texto.lower().startswith(prefix.lower()):
            item['c'] = nueva_cat
            moved += 1
            print(f'✓ {texto[:50]}... → {nueva_cat}')
            break

open('www/data/db-master.js', 'w', encoding='utf-8').write('const db_master = ' + json.dumps(db, ensure_ascii=False, indent=2) + ';')

from collections import Counter
counts = Counter(d.get('c') for d in db)
print(f'\nTotal movidas: {moved}')
print(f'bienvenida ahora tiene: {counts.get("bienvenida", 0)} frases')
print(f'timeshare_club: {counts.get("timeshare_club", 0)}')
print(f'presentacion_guia: {counts.get("presentacion_guia", 0)}')
