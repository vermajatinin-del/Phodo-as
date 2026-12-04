export type Photo = {
  id: string
  src: string
  title: string
  year: string
  caption: string
  aspectRatio: string
  x: number
  y: number
  width: number
  rotation: number
}

export const photos: Photo[] = [
  { id: 'bubbles', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bubbles-hn9gLOIhoZUGYVf5QA5lu476PLAg5u.jpeg', title: 'Bubbles', year: '', caption: 'Iridescent bubbles shimmer against a dark background.', aspectRatio: '4 / 3', x: 450, y: 85, width: 280, rotation: -3 },
  { id: 'sketchbook', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Sketchbook-uj15ND7q1GfakjR2vQvdLYwOXt7vTB.jpeg', title: 'Sketchbook', year: '', caption: 'Hands hold a small locked sketchbook in a garden.', aspectRatio: '3 / 4', x: 850, y: 60, width: 215, rotation: 2 },
  { id: 'rock', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rock-tTTkXyFDZMCYnxE8dbs0YagLdZHgTa.jpeg', title: 'Rock', year: '', caption: 'A blue tag rests among stones and earth.', aspectRatio: '3 / 4', x: 1200, y: 100, width: 205, rotation: -2 },
  { id: 'brutalism', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Brutalism-6S139EoDgxvkD38NBX6HqfcuTZqLEs.jpeg', title: 'Brutalism', year: '', caption: 'A brick building cuts sharp lines against a clear blue sky.', aspectRatio: '3 / 4', x: 100, y: 300, width: 230, rotation: 3 },
  { id: 'still-water', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Still%20Water-CJGtuy17mTeMXns9PUoFUZpRCcYalN.jpeg', title: 'Still Water', year: '', caption: 'Fallen leaves float across the dark surface of still water.', aspectRatio: '4 / 3', x: 510, y: 420, width: 285, rotation: 2 },
  { id: 'after-hours', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/After%20Hours-KK1YEpNK0PVzMnzsp5ZHlboYNKoxfi.jpeg', title: 'After Hours', year: '', caption: 'A quiet, shadowed corridor opens onto a sunlit landscape.', aspectRatio: '4 / 3', x: 890, y: 425, width: 290, rotation: -3 },
  { id: 'bus', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bus-3eZsrhvHtfi0ChSLI3a1XiqWRczVXD.jpeg', title: 'Bus', year: '', caption: 'Green window shades illuminate a dim bus interior.', aspectRatio: '4 / 3', x: 1280, y: 470, width: 280, rotation: 3 },
  { id: 'be-seated', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Be%20Seated-DmHdkqLPnEhpiZXpUrylQmV89lUVfH.jpeg', title: 'Be Seated', year: '', caption: 'Passengers sit together along the aisle of a bus.', aspectRatio: '3 / 4', x: 170, y: 700, width: 215, rotation: -2 },
  { id: 'winter', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Winter%20Has%20Come-eBp0RlCS7HlUW2hukX4qbb03arCRmo.jpeg', title: 'Winter Has Come', year: '', caption: 'A white dog rests on a patch of sunlit pavement.', aspectRatio: '3 / 4', x: 490, y: 820, width: 215, rotation: 3 },
  { id: 'yellow-bus', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Yellow%20Bus-k0rEx7LPPHUolJioW9nUEJ4nk66Hrm.jpeg', title: 'Yellow Bus', year: '', caption: 'A yellow and blue bus waits beside a busy street.', aspectRatio: '4 / 3', x: 810, y: 780, width: 290, rotation: -4 },
  { id: 'chai', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Chai-ifN7hghZ0BrQrNKye7kjzjLvNuaYcA.jpeg', title: 'Chai', year: '', caption: 'A cup of chai sits in front of a brightly lit café.', aspectRatio: '3 / 4', x: 1150, y: 820, width: 210, rotation: 2 },
  { id: 'hope', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Hope-7ZUT80XDlD5miO77UF7RHXsCbuPql5.jpeg', title: 'Hope', year: '', caption: 'A child and an adult share a quiet moment on a journey.', aspectRatio: '3 / 4', x: 1550, y: 130, width: 215, rotation: -2 },
  { id: 'commute', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Commute-UCOGmVtHmYRr9ofcGHaKTEHhSRdDTP.jpeg', title: 'Commute', year: '', caption: 'Passengers and their belongings fill a colorful train carriage.', aspectRatio: '3 / 4', x: 1880, y: 80, width: 215, rotation: 4 },
  { id: 'diwali', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Diwali-i70aBooe38ziPTpaVFo2QIL1Kzspe3.jpeg', title: 'Diwali', year: '', caption: 'Lights and traffic fill a bustling market street at night.', aspectRatio: '3 / 4', x: 1690, y: 520, width: 220, rotation: -3 },
  { id: 'market', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Market-zqeKpCuoBANTQfBXwV7dMEKhHg8wAD.jpeg', title: 'Market', year: '', caption: 'Colorful fabrics line a narrow market passage.', aspectRatio: '3 / 4', x: 2090, y: 470, width: 215, rotation: 2 },
  { id: 'stand-alone', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Stand%20Alone-FEwlUIqFMV2VDQNLofqZs6gm2PcSz9.jpeg', title: 'Stand Alone', year: '', caption: 'A dog stands alone on a flight of steps at night.', aspectRatio: '3 / 4', x: 1480, y: 1050, width: 215, rotation: 3 },
  { id: 'travel', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Travel-yydShHBhNT0l6PY9zyICNHP7xoYZaO.jpeg', title: 'Travel', year: '', caption: 'A book catches a shaft of light beside a travel bag.', aspectRatio: '4 / 3', x: 1800, y: 1060, width: 270, rotation: -2 },
  { id: 'shawarma', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Shawarma-OshzuKACd0FJKydnogCPdhHBUHeNxq.jpeg', title: 'Shawarma', year: '', caption: 'Shawarma roasts beside the warm glow of a heater.', aspectRatio: '3 / 4', x: 2150, y: 1100, width: 205, rotation: 3 },
  { id: 'train', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Train-c8htHxJdbYbqCD7ULVBfHReg8lQj9H.jpeg', title: 'Train', year: '', caption: 'A repurposed rice sack hangs beside a train window.', aspectRatio: '3 / 4', x: 120, y: 1220, width: 215, rotation: -3 },
  { id: 'outer-world', src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Outer%20Wolrd-nqqFGxQFgqeFkj5NySiXqaEryoy3nH.jpeg', title: 'Outer World', year: '', caption: 'A passenger looks at a phone as the tracks pass outside.', aspectRatio: '4 / 3', x: 770, y: 1220, width: 290, rotation: 2 },
]
