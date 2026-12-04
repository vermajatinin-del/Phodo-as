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

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`

export const photos: Photo[] = [
  { id: 'coast', src: image('photo-1473116763249-2faaef81ccda'), title: 'Somewhere by the sea', year: '2023', caption: 'A little quieter at the edge of the world.', aspectRatio: '4 / 5', x: 470, y: 75, width: 225, rotation: -3 },
  { id: 'mountains', src: image('photo-1464822759023-fed622ff2c3b'), title: 'The long way up', year: '2022', caption: 'Mountains have a way of making everything feel smaller.', aspectRatio: '4 / 3', x: 850, y: 70, width: 300, rotation: 2 },
  { id: 'street', src: image('photo-1519501025264-65ba15a82390'), title: 'A city in passing', year: '2023', caption: 'A moment caught between here and there.', aspectRatio: '4 / 5', x: 1240, y: 110, width: 205, rotation: -2 },
  { id: 'desert', src: image('photo-1509316785289-025f5b846b35'), title: 'The warmest afternoon', year: '2021', caption: 'A place that seemed to go on forever.', aspectRatio: '3 / 2', x: 110, y: 310, width: 285, rotation: 3 },
  { id: 'water', src: image('photo-1470770841072-f978cf4d019e'), title: 'Still, for a while', year: '2024', caption: 'The kind of quiet you want to remember.', aspectRatio: '4 / 5', x: 570, y: 420, width: 240, rotation: 2 },
  { id: 'architecture', src: image('photo-1511818966892-d7d671e672a2'), title: 'Light finds a way', year: '2022', caption: 'A study in light, lines, and looking up.', aspectRatio: '1 / 1', x: 930, y: 390, width: 240, rotation: -3 },
  { id: 'forest', src: image('photo-1448375240586-882707db888b'), title: 'Into the green', year: '2023', caption: 'A slow walk with nowhere else to be.', aspectRatio: '4 / 5', x: 1310, y: 450, width: 220, rotation: 3 },
  { id: 'ocean', src: image('photo-1500375592092-40eb2168fd21'), title: 'Salt in the air', year: '2024', caption: 'The sea, exactly as I remember it.', aspectRatio: '3 / 2', x: 210, y: 760, width: 310, rotation: -2 },
  { id: 'road', src: image('photo-1500530855697-b586d89ba3ee'), title: 'A road to nowhere', year: '2021', caption: 'Somewhere along the way became the destination.', aspectRatio: '3 / 2', x: 650, y: 950, width: 275, rotation: 3 },
  { id: 'canyon', src: image('photo-1474044159687-1ee9f3a51722'), title: 'Earth, in layers', year: '2022', caption: 'A landscape written over a very long time.', aspectRatio: '4 / 5', x: 1080, y: 850, width: 220, rotation: -4 },
  { id: 'sunset', src: image('photo-1500534623283-312aade485b7'), title: 'The last light', year: '2023', caption: 'One of those evenings you wish would last.', aspectRatio: '3 / 2', x: 1590, y: 160, width: 300, rotation: 2 },
  { id: 'lake', src: image('photo-1501785888041-af3ef285b470'), title: 'A slower morning', year: '2024', caption: 'A little time to take it all in.', aspectRatio: '4 / 5', x: 1790, y: 550, width: 225, rotation: -2 },
  { id: 'travel', src: image('photo-1469474968028-56623f02e42e'), title: 'Far from familiar', year: '2022', caption: 'A view worth keeping close.', aspectRatio: '3 / 2', x: 1500, y: 1030, width: 295, rotation: 4 },
  { id: 'hills', src: image('photo-1470252649378-9c29740c9fa8'), title: 'Before the day begins', year: '2021', caption: 'Morning light, and nothing in a hurry.', aspectRatio: '1 / 1', x: 2080, y: 1160, width: 240, rotation: -3 },
]
