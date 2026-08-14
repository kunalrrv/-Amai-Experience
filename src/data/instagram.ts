import { InstagramPost, ReviewItem } from '../types';
import heroImg from '../assets/images/amai_hero_banner_1786558686487.jpg';
import signatureDishImg from '../assets/images/amai_signature_dish_1786558704166.jpg';
import sushiDimsumImg from '../assets/images/amai_sushi_dimsum_1786558717304.jpg';

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig-1',
    imageUrl: signatureDishImg,
    caption: 'Slice of happiness! ✨ Our signature Basque Burnt Cheesecake paired with brown sugar boba milk tea. Have you tried this match made in dessert heaven? #AmaiExperience #BasqueCheesecake #BobaLove',
    likes: 1842,
    comments: 89,
    tag: '#AmaiExperience',
    date: '2 HOURS AGO',
  },
  {
    id: 'ig-2',
    imageUrl: sushiDimsumImg,
    caption: 'Handcrafted precision in every single roll! 🍣 Fresh Atlantic salmon flame-torched to perfection. Book your table on Swiggy Dineout for this weekend! #AmayaExperience #SushiArt #PanAsianBistro',
    likes: 2310,
    comments: 114,
    tag: '#SwiggyDineout',
    date: '1 DAY AGO',
  },
  {
    id: 'ig-3',
    imageUrl: heroImg,
    caption: 'Warm timber, soft glow, and the finest Asian fusion aromas. Welcome to your cozy escape at Amaya Experience. Reserve your favorite Zen Booth today! ⛩️🍵',
    likes: 3105,
    comments: 142,
    tag: '#AmaiAmbience',
    date: '3 DAYS AGO',
  },
  {
    id: 'ig-4',
    imageUrl: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=800&q=80',
    caption: 'Cloud-like Jiggly Japanese Soufflé Pancakes dusted with Kyoto Uji Matcha powder! 🥞 Green tea lovers rejoice! 💚 #MatchaSoufflé #JapaneseDesserts #AmaiExperience',
    likes: 2950,
    comments: 178,
    tag: '#JapaneseDesserts',
    date: '5 DAYS AGO',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    author: 'Priya Sharma',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2 days ago',
    comment: 'The Basque burnt cheesecake at Amaya Experience is literally out of this world! Melt in your mouth delicious. We booked a table via Swiggy Dineout and received instant confirmation & 15% discount on our bill. 10/10 recommend!',
    source: 'Google Maps',
    dishRecommended: 'Amaya Signature Basque Burnt Cheesecake',
  },
  {
    id: 'rev-2',
    author: 'Rohan Kulkarni',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '1 week ago',
    comment: 'Best sushi and boba tea in town! The Volcano Salmon Roll was flamed right in front of us at the Omakase counter. Fast delivery through Swiggy Express as well when ordering home.',
    source: 'Swiggy Dineout',
    dishRecommended: 'Volcano Salmon Roll & Brown Sugar Boba',
  },
  {
    id: 'rev-3',
    author: 'Ananya Deshmukh',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Beautiful aesthetic interior with warm terracotta vibes. The Truffle Edamame Dumplings and Matcha Soufflé Pancakes are a must-try. Such polite staff and serene atmosphere!',
    source: 'Google Maps',
    dishRecommended: 'Truffle Edamame Dumplings',
  },
];
