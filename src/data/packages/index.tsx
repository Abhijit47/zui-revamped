export const ROOT = 'https://zaanyantravels.com/wp-content/uploads/2026/'

export const IMG = {
  logo: '/zaanyan-logo.png',
  hero: ROOT + '08/masa-hu-wUlHYUMcz7U-unsplash-scaled.jpg',
  egypt: ROOT + '09/noha-badawi-zRv06yXd-wY-unsplash-scaled.jpg',
  dubai: ROOT + '03/BUGGY.jpg',
  vietnam: ROOT + '07/chu-chu-fFghADH20qk-unsplash-scaled.jpg',
  singapore: ROOT + '09/kristijan-arsov-gKOs8E4BubE-unsplash-scaled.jpg',
  malaysia: ROOT + '09/izuddin-helmi-adnan-1e71PSox7m8-unsplash.jpg',
  azerbaijan: ROOT + '09/orkhan-farmanli-l_VCR_9aZvg-unsplash-scaled.jpg',
  thailand: ROOT + '07/sumit-chinchane-jWKk-0ZBUyg-unsplash-scaled.jpg',
  indonesia:
    ROOT + '07/sebastian-pena-lambarri-U_i6h9Y50wQ-unsplash-scaled.jpg',
  australia: ROOT + '09/stas-kulesh-K7SpoL5UOdM-unsplash-scaled.jpg',
  almaty: ROOT + '09/polina-skaia-ToJNyWpDn9I-unsplash-scaled.jpg',
  georgia: ROOT + '07/diane-picchiottino-bWelJNFkGnw-unsplash-scaled.jpg',
  maldives: ROOT + '07/mike-swigunski-k9Zeq6EH_bk-unsplash-scaled.jpg',
  services: ROOT + '07/international_holidays-scaled.jpg',
  custom: ROOT + '07/customized_tours-scaled.jpg',
  luxury: ROOT + '07/luxury_tours-scaled.jpg',
  partners: ROOT + '07/oxana-v-qoAIlAmLJBU-unsplash-scaled.jpg',
  plane:
    'https://images.unsplash.com/photo-1603309040631-772df9922ef0?q=80&w=1965&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
  uzbek:
    'https://zaanyantravels.com/wp-content/uploads/2026/10/dmitriy-efimov-IyeWrvpt7sQ-unsplash-1024x512.jpg',
}
export const destinations = [
  [
    'Egypt',
    '5,000 years in the making, ready for you.',
    IMG.egypt,
    'Ancient wonders',
  ],
  [
    'Dubai',
    'Desert dunes, gold souks and record-breaking skylines.',
    IMG.dubai,
    'City & desert',
  ],
  [
    'Vietnam',
    'Emerald bays, lantern-lit old towns and Mekong mornings.',
    IMG.vietnam,
    'Culture & coast',
  ],
  [
    'Singapore',
    'A garden city of light, flavour and effortless days.',
    IMG.singapore,
    'City break',
  ],
  [
    'Malaysia',
    'Rainforest, island coastline and a futuristic skyline.',
    IMG.malaysia,
    'Island escape',
  ],
  [
    'Azerbaijan',
    'Ancient fire temples meet the glass curves of Baku.',
    IMG.azerbaijan,
    'Newly added',
  ],
  [
    'Thailand',
    'Island beaches by day, street-food markets by night.',
    IMG.thailand,
    'Island life',
  ],
  [
    'Indonesia',
    'Volcano sunrises, rice terraces and temple mornings.',
    IMG.indonesia,
    'Slow travel',
  ],
  [
    'Australia',
    'Reef, coastline and the long open road.',
    IMG.australia,
    'Outdoors',
  ],
  [
    'Almaty',
    'Alpine lakes and wide streets beneath the Tien Shan.',
    IMG.almaty,
    'Newly added',
  ],
  [
    'Georgia',
    'Caucasus peaks, cave towns and Tbilisi’s old quarter.',
    IMG.georgia,
    'Mountain culture',
  ],
  [
    'Maldives',
    'Quiet atolls, house reefs and water you can see through.',
    IMG.maldives,
    'Barefoot luxury',
  ],
  [
    'Uzbekistan',
    'Mountain air and open skies beyond Tashkent.',
    IMG.uzbek,
    'Mountain escape',
  ],
]

export const tourPackages = [
  {
    title: 'Amirsoy, Chimgan & Charvak',
    destination: 'Uzbekistan',
    style: 'Nature & outdoors',
    days: 5,
    image: IMG.uzbek,
    summary:
      'Mountain resort views, outdoor activities and a day beside the reservoir.',
    path: '/tours/tashkent-amirsoy-chimgan-charvak',
  },
  {
    title: 'Cairo & the Nile',
    destination: 'Egypt',
    style: 'Culture & history',
    days: 7,
    image: IMG.egypt,
    summary:
      'A first look at ancient landmarks, Cairo streets and a slower stretch along the Nile.',
  },
  {
    title: 'Dubai: City & Desert',
    destination: 'Dubai',
    style: 'City & desert',
    days: 5,
    image: IMG.dubai,
    summary:
      'Pair skyline days with time in the desert and space to set your own pace.',
  },
  {
    title: 'Vietnam: Hanoi to the Bay',
    destination: 'Vietnam',
    style: 'Culture & coast',
    days: 8,
    image: IMG.vietnam,
    summary:
      'Old-quarter wandering, local flavours and time around the limestone coast.',
  },
  {
    title: 'Tbilisi & the Caucasus',
    destination: 'Georgia',
    style: 'Mountain & culture',
    days: 7,
    image: IMG.georgia,
    summary:
      'City lanes, regional food and an unhurried route towards the mountains.',
  },
  {
    title: 'Almaty & the Tien Shan',
    destination: 'Almaty',
    style: 'Nature & outdoors',
    days: 5,
    image: IMG.almaty,
    summary:
      'A city base with room for mountain scenery and fresh-air day trips.',
  },
  {
    title: 'Maldives: Island Time',
    destination: 'Maldives',
    style: 'Island escape',
    days: 5,
    image: IMG.maldives,
    summary:
      'A restful island stay with time for the reef, the water and doing very little.',
  },
  {
    title: 'Thailand: Old Town to Shore',
    destination: 'Thailand',
    style: 'Culture & coast',
    days: 8,
    image: IMG.thailand,
    summary:
      'Blend market mornings, cultural stops and a few slower days by the sea.',
  },
  {
    title: 'Australia: Coast & Country',
    destination: 'Australia',
    style: 'Road trip',
    days: 12,
    image: IMG.australia,
    summary:
      'A flexible longer route that leaves room for coastline, open roads and local stops.',
  },
  {
    title: 'Singapore: A City Break',
    destination: 'Singapore',
    style: 'City break',
    days: 4,
    image: IMG.singapore,
    summary:
      'A compact city stay with neighbourhood food, gardens and easy-going days.',
  },
]

export const days = [
  [
    'Arrival in Tashkent',
    'Transfer to your pre-booked hotel and check in. The rest of the day is yours to settle in.',
    ['Airport meet & greet', 'Private hotel transfer', 'Free time'],
  ],
  [
    'A day at Amirsoy',
    'Take in the mountain scenery at Amirsoy resort, with time for a walk and a cable-car ride.',
    ['Visit Amirsoy', 'Walk / hiking', 'Cable car ride', 'Resort activities'],
  ],
  [
    'Full-day Chimgan tour',
    'Explore Chimgan at your own pace. Choose from a range of outdoor activities in the mountain area.',
    [
      'Walk / hiking',
      'Horse riding',
      'Quad bike ride',
      'Horse-drawn carriage',
      'Mountain bike',
    ],
  ],
  [
    'Charvak Reservoir',
    'Enjoy a relaxed day by the water, with time for sightseeing and optional activities.',
    ['Boat cruise', 'Sightseeing', 'Walk / swimming', 'Jet skiing'],
  ],
  [
    'Departure',
    'Have breakfast at the hotel, then transfer to the airport for your onward flight.',
    ['Breakfast', 'Airport transfer'],
  ],
]
