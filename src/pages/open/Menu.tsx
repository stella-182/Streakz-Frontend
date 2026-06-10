import { useEffect, useState, ChangeEvent } from 'react';
import { getPublicMenu, getBranches, getPublicMenuByBranch, placePublicOrder } from '../../api/api';
import type { MenuItem, Branch } from '../../types';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

const CATEGORY_ICONS: Record<string, string> = {
  Breakfast: '🌅', Starter: '🥗', Soup: '🍲',
  Lunch: '🍽', Dinner: '🌙', Dessert: '🍰', Drinks: '🥤',
};

const FOOD_IMAGES: Record<string, string> = {
  // 🌅 BREAKFAST
  'Royal English Breakfast': 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  'Full English Breakfast': 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  'Manchester Breakfast': 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  'Scottish Breakfast': 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  'Yorkshire Breakfast': 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  'Liverpool Breakfast': 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  'Eggs Benedict': 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&fit=crop',
  'Avocado Eggs Benedict': 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&fit=crop',
  'Eggs Florentine': 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&fit=crop',
  'Lobster Omelette': 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600&fit=crop',
  'Masala Omelette': 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600&fit=crop',
  'Smashed Eggs on Toast': 'https://images.unsplash.com/photo-1510693206972-df098062cb71?w=600&fit=crop',
  'Avocado Toast': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&fit=crop',
  'Avocado Royale': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&fit=crop',
  'Smashed Avo Eggs': 'https://images.unsplash.com/photo-1541519227354-08fa5d50c820?w=600&fit=crop',
  'Pancakes Stack': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&fit=crop',
  'Buttermilk Pancakes': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&fit=crop',
  'Scots Pancakes': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&fit=crop',
  'French Crepes': 'https://images.unsplash.com/photo-1519676867240-f03562e64548?w=600&fit=crop',
  'Spiced French Toast': 'https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&fit=crop',
  'Smoked Salmon Royale': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&fit=crop',
  'Smoked Salmon Bagel': 'https://images.unsplash.com/photo-1551782450-a2132b4ba21d?w=600&fit=crop',
  'Smoked Kipper': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&fit=crop',
  'Acai Bowl': 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=600&fit=crop',
  'Granola Bowl': 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&fit=crop',
  'Porridge with Honey': 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?w=600&fit=crop',
  'Porridge with Whisky': 'https://images.unsplash.com/photo-1495214783159-3503fd1b572d?w=600&fit=crop',
  'Bacon Sandwich': 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&fit=crop',
  'Breakfast Bap': 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&fit=crop',
  'Paratha and Eggs': 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&fit=crop',
  'Vegan Breakfast': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&fit=crop',

  // 🥗 STARTERS
  'Foie Gras Terrine': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&fit=crop',
  'Truffle Burrata': 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?w=600&fit=crop',
  'Oysters Rockefeller': 'https://images.unsplash.com/photo-1606731219412-4cd7d5f08a38?w=600&fit=crop',
  'Seared Scallops': 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=600&fit=crop',
  'Tuna Tartare': 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&fit=crop',
  'Wagyu Beef Carpaccio': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Caesar Salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&fit=crop',
  'Garlic Bread': 'https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600&fit=crop',
  'Garlic Mushrooms': 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&fit=crop',
  'Chicken Wings': 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=600&fit=crop',
  'Bruschetta': 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=600&fit=crop',
  'Prawn Cocktail': 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=600&fit=crop',
  'Prawn Skewers': 'https://images.unsplash.com/photo-1559742811-822873691df8?w=600&fit=crop',
  'Calamari': 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=600&fit=crop',
  'Crab Cakes': 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&fit=crop',
  'Onion Bhaji': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&fit=crop',
  'Samosas': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&fit=crop',
  'Chicken Tikka Starter': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&fit=crop',
  'Seekh Kebab': 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&fit=crop',
  'Haggis Bon Bons': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&fit=crop',
  'Smoked Mackerel Pate': 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=600&fit=crop',
  'Deep Fried Brie': 'https://images.unsplash.com/photo-1571167530149-c1105da4c2ca?w=600&fit=crop',
  'Salt and Pepper Squid': 'https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?w=600&fit=crop',
  'Chicken Liver Pate': 'https://images.unsplash.com/photo-1571167530149-c1105da4c2ca?w=600&fit=crop',
  'Baked Camembert': 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&fit=crop',
  'Melon and Parma Ham': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&fit=crop',
  'Pate on Toast': 'https://images.unsplash.com/photo-1571167530149-c1105da4c2ca?w=600&fit=crop',

  // 🍲 SOUPS
  'Lobster Bisque': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'French Onion Soup': 'https://images.unsplash.com/photo-1600803907087-f56d462fd26b?w=600&fit=crop',
  'Wild Mushroom Velouté': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',
  'Mushroom Cream Soup': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',
  'Tomato Basil Soup': 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&fit=crop',
  'Tomato and Basil Soup': 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&fit=crop',
  'Cullen Skink': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Cock a Leekie': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',
  'Mushy Pea Soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Seafood Chowder': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Gazpacho': 'https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&fit=crop',
  'Mulligatawny Soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Dal Soup': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',
  'Yorkshire Pudding Soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Leek and Potato Soup': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',
  'Scouse Soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Minestrone': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',
  'Chicken Broth': 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&fit=crop',

  // 🍽 LUNCH
  'Wagyu Beef Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  'Manchester Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  'Scottish Beef Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  'Masala Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  'Scouse Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  'Beef Burger': 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  'Black Truffle Pizza': 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&fit=crop',
  'Margherita Pizza': 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&fit=crop',
  'Lobster Pasta': 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&fit=crop',
  'King Prawn Linguine': 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&fit=crop',
  'Pasta Bolognese': 'https://images.unsplash.com/photo-1551183053-bf91798d9a09?w=600&fit=crop',
  'Pasta Carbonara': 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&fit=crop',
  'Spaghetti Carbonara': 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&fit=crop',
  'Saffron Risotto': 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&fit=crop',
  'Vegetable Risotto': 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&fit=crop',
  'Club Royal': 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&fit=crop',
  'Club Sandwich': 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&fit=crop',
  'Yorkshire Roast Beef Sandwich': 'https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&fit=crop',
  'Chicken Caesar Wrap': 'https://images.unsplash.com/photo-1583400996684-6e60dd1b5c42?w=600&fit=crop',
  'Grilled Chicken Wrap': 'https://images.unsplash.com/photo-1583400996684-6e60dd1b5c42?w=600&fit=crop',
  'Paneer Wrap': 'https://images.unsplash.com/photo-1583400996684-6e60dd1b5c42?w=600&fit=crop',
  'Lancashire Hotpot': 'https://images.unsplash.com/photo-1574484284002-952d92a03a05?w=600&fit=crop',
  'Fish and Chips': 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&fit=crop',
  'Smoked Haddock Fish Cakes': 'https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=600&fit=crop',
  'Fish Tacos': 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&fit=crop',
  'Lobster Roll': 'https://images.unsplash.com/photo-1559742811-822873691df8?w=600&fit=crop',
  'Vegan Buddha Bowl': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&fit=crop',
  'Grilled Mackerel Sandwich': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&fit=crop',
  'Birmingham Balti': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&fit=crop',
  'Chicken Biryani': 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&fit=crop',
  'Haggis Neeps and Tatties': 'https://images.unsplash.com/photo-1574484284002-952d92a03a05?w=600&fit=crop',
  'Stovies': 'https://images.unsplash.com/photo-1574484284002-952d92a03a05?w=600&fit=crop',
  "Ploughman's Lunch": 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&fit=crop',
  'Cheese and Onion Pie': 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&fit=crop',
  'Blind Scouse': 'https://images.unsplash.com/photo-1574484284002-952d92a03a05?w=600&fit=crop',

  // 🌙 DINNER
  'Wagyu Tomahawk Steak': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&fit=crop',
  'Grilled Ribeye Steak': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&fit=crop',
  'Aberdeen Angus Steak': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&fit=crop',
  'Beef Sirloin Steak': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&fit=crop',
  'Braised Beef Short Rib': 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&fit=crop',
  'Beef Wellington': 'https://images.unsplash.com/photo-1600891964092-4316c288032e?w=600&fit=crop',
  'Vegetable Wellington': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&fit=crop',
  'Whole Roasted Lobster': 'https://images.unsplash.com/photo-1559742811-822873691df8?w=600&fit=crop',
  'King Prawn Balti': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&fit=crop',
  'Pan Seared Duck Breast': 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600&fit=crop',
  'Rack of Lamb': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Roast Lamb Rack': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Slow Cooked Lamb Shank': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Lamb Shank': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Slow Cooked Lamb Scouse': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Lamb Rogan Josh': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&fit=crop',
  'Lamb Seekh Kebab Platter': 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&fit=crop',
  'Pan Seared Turbot': 'https://images.unsplash.com/photo-1611599537845-1c7aca0091c0?w=600&fit=crop',
  'Pan Seared Salmon': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&fit=crop',
  'Grilled Sea Bass': 'https://images.unsplash.com/photo-1611599537845-1c7aca0091c0?w=600&fit=crop',
  'Grilled Seabass': 'https://images.unsplash.com/photo-1611599537845-1c7aca0091c0?w=600&fit=crop',
  'Grilled Swordfish': 'https://images.unsplash.com/photo-1611599537845-1c7aca0091c0?w=600&fit=crop',
  'Pan Fried Trout': 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=600&fit=crop',
  'Bouillabaisse': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  'Roasted Suckling Pig': 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&fit=crop',
  'Slow Roast Pork Belly': 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&fit=crop',
  'Pork Tenderloin': 'https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?w=600&fit=crop',
  'Steak and Ale Pie': 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&fit=crop',
  'Chicken and Leek Pie': 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?w=600&fit=crop',
  'Roast Chicken': 'https://images.unsplash.com/photo-1567529692333-de9fd6772897?w=600&fit=crop',
  'Chicken Supreme': 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=600&fit=crop',
  'Chicken Tikka Masala': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&fit=crop',
  'Sunday Roast': 'https://images.unsplash.com/photo-1567529692333-de9fd6772897?w=600&fit=crop',
  'Roasted Highland Venison': 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&fit=crop',
  'Vegetable Korma': 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&fit=crop',

  // 🍰 DESSERTS
  'Chocolate Soufflé': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&fit=crop',
  'Chocolate Lava Cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&fit=crop',
  'Chocolate Brownie': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&fit=crop',
  'Chocolate Fudge Cake': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&fit=crop',
  'Vegan Chocolate Mousse': 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&fit=crop',
  'Crème Brûlée': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&fit=crop',
  'Tiramisu': 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&fit=crop',
  'Gold Leaf Cheesecake': 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&fit=crop',
  'Cheesecake': 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=600&fit=crop',
  'Ice Cream Selection': 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&fit=crop',
  'Shortbread and Ice Cream': 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&fit=crop',
  'Kheer': 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=600&fit=crop',
  'Mille-Feuille': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&fit=crop',
  'Sticky Toffee Pudding': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&fit=crop',
  'Treacle Sponge': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&fit=crop',
  'Bread and Butter Pudding': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&fit=crop',
  'Clootie Dumpling': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&fit=crop',
  'Gajar Ka Halwa': 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&fit=crop',
  'Apple Crumble': 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&fit=crop',
  'Cranachan': 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&fit=crop',
  'Tropical Fruit Pavlova': 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&fit=crop',
  'Eton Mess': 'https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?w=600&fit=crop',
  'Cheese Board': 'https://images.unsplash.com/photo-1452195100486-9cc805987862?w=600&fit=crop',
  'Yorkshire Curd Tart': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&fit=crop',
  'Bakewell Tart': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&fit=crop',
  'Lemon Tart': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&fit=crop',
  'Gulab Jamun': 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=600&fit=crop',

  // 🥤 DRINKS
  'Dom Pérignon Champagne': 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=600&fit=crop',
  'Vintage Bordeaux': 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&fit=crop',
  'Rare Whisky Flight': 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&fit=crop',
  'Single Malt Whisky': 'https://images.unsplash.com/photo-1569529465841-dfecdab7503b?w=600&fit=crop',
  'Scottish Ale': 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=600&fit=crop',
  'Artisan Coffee': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&fit=crop',
  'Cappuccino': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&fit=crop',
  'Flat White': 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&fit=crop',
  'Cold Brew Coffee': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&fit=crop',
  'Iced Latte': 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&fit=crop',
  'English Breakfast Tea': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&fit=crop',
  'Scottish Tea': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&fit=crop',
  'Yorkshire Tea': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&fit=crop',
  'Masala Tea': 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&fit=crop',
  'Hot Chocolate': 'https://images.unsplash.com/photo-1542990253-a781e3ec9f26?w=600&fit=crop',
  'Fresh Orange Juice': 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&fit=crop',
  'Fresh Pressed Juice': 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600&fit=crop',
  'Mango Smoothie': 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&fit=crop',
  'Mango Lassi': 'https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&fit=crop',
  'Strawberry Milkshake': 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&fit=crop',
  'Lemonade': 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&fit=crop',
  'Rhubarb Lemonade': 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&fit=crop',
  'Elderflower Lemonade': 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&fit=crop',
  'Rose Sharbat': 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&fit=crop',
  'Fresh Lime Soda': 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=600&fit=crop',
  'Sparkling Water': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&fit=crop',
  'Irn Bru': 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&fit=crop',
  'Ginger Beer': 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=600&fit=crop',
};

const CATEGORY_FALLBACK: Record<string, string> = {
  Breakfast: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=600&fit=crop',
  Starter: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&fit=crop',
  Soup: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600&fit=crop',
  Lunch: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&fit=crop',
  Dinner: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&fit=crop',
  Dessert: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&fit=crop',
  Drinks: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&fit=crop',
};

const HERO = 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&fit=crop';

interface CartItem { item: MenuItem; quantity: number; }

export default function Menu() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [branches, setBranches] = useState<Branch[]>([]);
  const [selectedBranch, setSelectedBranch] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [tableNumber, setTableNumber] = useState<string>('');
  const [orderType, setOrderType] = useState<'dine-in' | 'online'>('dine-in');
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [ordering, setOrdering] = useState(false);
  const [orderError, setOrderError] = useState<string>('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    getBranches().then((r) => setBranches(r.data));
    getPublicMenu().then((r) => setMenu(r.data));
  }, []);

  const handleBranchChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    setSelectedBranch(id);
    setCart([]);
    setTableNumber('');
    setOrderError('');
    if (id) {
      getPublicMenuByBranch(parseInt(id)).then((r) => setMenu(r.data));
    } else {
      getPublicMenu().then((r) => setMenu(r.data));
    }
    setSelectedCategory('All');
  };

  const getImage = (item: MenuItem) =>
    FOOD_IMAGES[item.name] ?? item.imageUrl ?? CATEGORY_FALLBACK[item.category] ?? HERO;

  const addToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) return prev.map((c) => c.item.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      return [...prev, { item, quantity: 1 }];
    });
    setSelectedItem(null);
  };

  const removeFromCart = (itemId: number) =>
    setCart((prev) => prev.filter((c) => c.item.id !== itemId));

  const changeQty = (itemId: number, delta: number) => {
    setCart((prev) =>
      prev.map((c) => c.item.id === itemId ? { ...c, quantity: Math.max(1, c.quantity + delta) } : c)
    );
  };

  const cartTotal = cart.reduce((sum, c) => sum + c.item.price * c.quantity, 0);
  const cartCount = cart.reduce((sum, c) => sum + c.quantity, 0);

  const handlePlaceOrder = async () => {
    if (cart.length === 0 || !selectedBranch) return;
    if (orderType === 'dine-in' && !tableNumber) return;
    setOrdering(true);
    setOrderError('');
    try {
      await placePublicOrder({
        branchId: parseInt(selectedBranch),
        tableNumber: orderType === 'dine-in' ? parseInt(tableNumber) : null,
        items: cart.map((c) => ({ menuItemId: c.item.id, quantity: c.quantity })),
      });
      setCart([]);
      setCartOpen(false);
      setTableNumber('');
      setOrderSuccess(true);
      setTimeout(() => setOrderSuccess(false), 6000);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message;
      setOrderError(msg ?? 'Failed to place order. Please ask a member of staff.');
    } finally {
      setOrdering(false);
    }
  };

  const categories = ['All', ...Array.from(new Set(menu.map((i) => i.category)))];
  const filtered = selectedCategory === 'All' ? menu : menu.filter((i) => i.category === selectedCategory);

  return (
    <div style={{ minHeight: '100vh', background: '#1a0a00' }}>
      <Navbar cartCount={cartCount} cartTotal={cartTotal} onCartOpen={() => setCartOpen(true)} />

      {/* HERO */}
      <div style={{
        marginTop: 60, height: 500,
        backgroundImage: `linear-gradient(rgba(26,10,0,0.4), rgba(26,10,0,0.85)), url(${HERO})`,
        backgroundSize: 'cover', backgroundPosition: 'center',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'center', alignItems: 'center', textAlign: 'center', padding: 40,
      }}>
        <h1 style={{ fontSize: 60, marginBottom: 16, color: '#d4a017' }}>Our Menu</h1>
        <p style={{ fontSize: 20, color: '#f5e6d3', maxWidth: 600, lineHeight: 1.6 }}>
          Fresh ingredients, exceptional taste — crafted with passion across all our UK branches
        </p>
      </div>

      {/* ORDER SUCCESS BANNER */}
      {orderSuccess && (
        <div style={{
          background: '#2d5a2d', color: '#a8ffa8', padding: '16px 40px',
          textAlign: 'center', fontSize: 18, fontWeight: 'bold',
        }}>
          ✅ Order placed! {orderType === 'dine-in' ? 'A member of staff will bring it to your table shortly.' : 'Your order is being prepared. Thank you!'}
        </div>
      )}

      <div style={{ padding: '40px 60px' }}>
        {/* FILTERS */}
        <div style={{
          background: '#2d1500', borderRadius: 12, padding: 24, marginBottom: 40,
          border: '1px solid #3d2500', display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center',
        }}>
          <div>
            <label style={{ color: '#d4a017', marginRight: 8 }}>🏪 Branch:</label>
            <select value={selectedBranch} onChange={handleBranchChange} style={{ minWidth: 220 }}>
              <option value="">All Branches</option>
              {branches.map((b) => (
                <option key={b.id} value={b.id}>{b.name} — {b.city}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {categories.map((cat) => (
              <button key={cat} onClick={() => setSelectedCategory(cat)}
                style={{
                  background: selectedCategory === cat ? '#d4a017' : 'transparent',
                  color: selectedCategory === cat ? '#1a0a00' : '#f5e6d3',
                  border: '1px solid #d4a017', padding: '8px 16px', borderRadius: 20, fontSize: 13,
                  cursor: 'pointer',
                }}>
                {CATEGORY_ICONS[cat] ?? ''} {cat}
              </button>
            ))}
          </div>
        </div>

        {!selectedBranch && (
          <p style={{ color: '#d4a017', textAlign: 'center', marginBottom: 24, fontSize: 15 }}>
            💡 Select a branch above to order food directly to your table
          </p>
        )}

        {/* MENU GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 28 }}>
          {filtered.map((item) => {
            const inCart = cart.find((c) => c.item.id === item.id);
            return (
              <div key={item.id}
                onClick={() => setSelectedItem(item)}
                style={{
                  background: '#2d1500', borderRadius: 16, cursor: 'pointer',
                  border: `1px solid ${inCart ? '#d4a017' : '#3d2500'}`, overflow: 'hidden',
                  transition: 'transform 0.2s, border-color 0.2s, box-shadow 0.2s',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-6px)';
                  e.currentTarget.style.boxShadow = '0 8px 32px rgba(212,160,23,0.25)';
                  if (!inCart) e.currentTarget.style.borderColor = '#8b0000';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                  e.currentTarget.style.borderColor = inCart ? '#d4a017' : '#3d2500';
                }}
              >
                <div style={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                  <img
                    src={getImage(item)}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={(e) => { e.currentTarget.src = CATEGORY_FALLBACK[item.category] ?? HERO; }}
                  />
                  <div style={{
                    position: 'absolute', top: 12, left: 12,
                    background: 'rgba(139,0,0,0.9)',
                    padding: '4px 12px', borderRadius: 20, fontSize: 12, color: '#f5e6d3',
                  }}>
                    {CATEGORY_ICONS[item.category]} {item.category}
                  </div>
                  <div style={{
                    position: 'absolute', top: 12, right: 12,
                    background: 'rgba(212,160,23,0.95)', color: '#1a0a00',
                    fontWeight: 'bold', padding: '4px 12px', borderRadius: 20, fontSize: 14,
                  }}>
                    £{item.price.toFixed(2)}
                  </div>
                  {inCart && (
                    <div style={{
                      position: 'absolute', bottom: 12, right: 12,
                      background: '#d4a017', color: '#1a0a00',
                      fontWeight: 'bold', padding: '4px 10px', borderRadius: 20, fontSize: 13,
                    }}>
                      ×{inCart.quantity} in cart
                    </div>
                  )}
                  {/* Hover overlay hint */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'rgba(26,10,0,0.45)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    opacity: 0, transition: 'opacity 0.2s',
                  }}
                    onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.opacity = '0'; }}
                  >
                    <span style={{ color: '#d4a017', fontWeight: 'bold', fontSize: 16, background: 'rgba(26,10,0,0.7)', padding: '8px 20px', borderRadius: 20 }}>
                      👆 Click to order
                    </span>
                  </div>
                </div>
                <div style={{ padding: 20 }}>
                  <h3 style={{ marginBottom: 6, fontSize: 18, color: '#f5e6d3' }}>{item.name}</h3>
                  <p style={{ color: '#9e7e5e', fontSize: 13, lineHeight: 1.6, marginBottom: 0 }}>
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <Footer />

      {/* FOOD ITEM MODAL */}
      {selectedItem && (
        <div
          onClick={() => setSelectedItem(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 300,
            background: 'rgba(0,0,0,0.75)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            padding: 24,
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: '#1a0a00', border: '2px solid #d4a017',
              borderRadius: 20, overflow: 'hidden',
              width: '100%', maxWidth: 540,
              boxShadow: '0 24px 80px rgba(0,0,0,0.8)',
            }}
          >
            {/* Modal image */}
            <div style={{ position: 'relative', height: 280 }}>
              <img
                src={getImage(selectedItem)}
                alt={selectedItem.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={(e) => { e.currentTarget.src = CATEGORY_FALLBACK[selectedItem.category] ?? HERO; }}
              />
              <div style={{
                position: 'absolute', top: 14, left: 14,
                background: 'rgba(139,0,0,0.9)', color: '#f5e6d3',
                padding: '4px 14px', borderRadius: 20, fontSize: 13,
              }}>
                {CATEGORY_ICONS[selectedItem.category]} {selectedItem.category}
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  position: 'absolute', top: 14, right: 14,
                  background: 'rgba(26,10,0,0.85)', border: '1px solid #d4a017',
                  color: '#f5e6d3', borderRadius: '50%', width: 36, height: 36,
                  fontSize: 18, cursor: 'pointer', lineHeight: 1,
                }}
              >✕</button>
            </div>

            {/* Modal body */}
            <div style={{ padding: '28px 32px 32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <h2 style={{ color: '#f5e6d3', margin: 0, fontSize: 24 }}>{selectedItem.name}</h2>
                <span style={{ color: '#d4a017', fontWeight: 'bold', fontSize: 26 }}>
                  £{selectedItem.price.toFixed(2)}
                </span>
              </div>
              <p style={{ color: '#9e7e5e', lineHeight: 1.7, fontSize: 15, marginBottom: 28 }}>
                {selectedItem.description ?? 'A delicious dish prepared fresh by our chefs.'}
              </p>

              {selectedBranch ? (
                <div style={{ display: 'flex', gap: 12 }}>
                  <button
                    onClick={() => { addToCart(selectedItem); }}
                    style={{
                      flex: 1, padding: '14px 0',
                      background: '#8b0000', color: '#f5e6d3',
                      border: '1px solid #d4a017', borderRadius: 10,
                      fontWeight: 'bold', fontSize: 16, cursor: 'pointer',
                    }}
                  >
                    🛒 Add to Cart
                  </button>
                  {cart.length > 0 && (
                    <button
                      onClick={() => { setSelectedItem(null); setCartOpen(true); }}
                      style={{
                        flex: 1, padding: '14px 0',
                        background: '#d4a017', color: '#1a0a00',
                        border: 'none', borderRadius: 10,
                        fontWeight: 'bold', fontSize: 16, cursor: 'pointer',
                      }}
                    >
                      View Cart ({cartCount})
                    </button>
                  )}
                </div>
              ) : (
                <div style={{ background: '#2d1500', border: '1px solid #3d2500', borderRadius: 10, padding: 16, textAlign: 'center' }}>
                  <p style={{ color: '#d4a017', margin: 0, fontSize: 14 }}>
                    💡 Select a branch from the menu to place an order
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* CART SIDEBAR */}
      {cartOpen && (
        <div style={{
          position: 'fixed', top: 0, right: 0, bottom: 0, width: 420,
          background: '#1a0a00', borderLeft: '2px solid #d4a017',
          zIndex: 200, display: 'flex', flexDirection: 'column',
          boxShadow: '-8px 0 40px rgba(0,0,0,0.6)',
        }}>
          <div style={{ padding: '24px 24px 16px', borderBottom: '1px solid #3d2500', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ color: '#d4a017', margin: 0 }}>🛒 Your Order</h2>
            <button onClick={() => setCartOpen(false)} style={{
              background: 'none', border: 'none', color: '#f5e6d3', fontSize: 24, cursor: 'pointer',
            }}>✕</button>
          </div>

          <div style={{ flex: 1, overflowY: 'auto', padding: 24 }}>
            {cart.length === 0 ? (
              <p style={{ color: '#9e7e5e', textAlign: 'center', marginTop: 40 }}>Your cart is empty</p>
            ) : cart.map((c) => (
              <div key={c.item.id} style={{
                background: '#2d1500', borderRadius: 10, padding: 16, marginBottom: 12,
                border: '1px solid #3d2500',
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                  <span style={{ color: '#f5e6d3', fontWeight: 'bold', fontSize: 15 }}>{c.item.name}</span>
                  <span style={{ color: '#d4a017', fontWeight: 'bold' }}>£{(c.item.price * c.quantity).toFixed(2)}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <button onClick={() => changeQty(c.item.id, -1)} style={{
                    background: '#3d2500', color: '#f5e6d3', border: 'none',
                    width: 28, height: 28, borderRadius: '50%', cursor: 'pointer', fontSize: 16,
                  }}>−</button>
                  <span style={{ color: '#f5e6d3', minWidth: 24, textAlign: 'center' }}>{c.quantity}</span>
                  <button onClick={() => changeQty(c.item.id, 1)} style={{
                    background: '#3d2500', color: '#f5e6d3', border: 'none',
                    width: 28, height: 28, borderRadius: '50%', cursor: 'pointer', fontSize: 16,
                  }}>+</button>
                  <button onClick={() => removeFromCart(c.item.id)} style={{
                    marginLeft: 'auto', background: 'none', border: 'none',
                    color: '#8b0000', cursor: 'pointer', fontSize: 20,
                  }}>🗑</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ padding: 24, borderTop: '1px solid #3d2500' }}>

            {/* Order type toggle */}
            <div style={{ display: 'flex', marginBottom: 16, borderRadius: 8, overflow: 'hidden', border: '1px solid #d4a017' }}>
              {(['dine-in', 'online'] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => { setOrderType(type); setOrderError(''); }}
                  style={{
                    flex: 1, padding: '10px 0', border: 'none', cursor: 'pointer',
                    fontWeight: 'bold', fontSize: 14,
                    background: orderType === type ? '#d4a017' : '#2d1500',
                    color: orderType === type ? '#1a0a00' : '#9e7e5e',
                    transition: 'all 0.2s',
                  }}
                >
                  {type === 'dine-in' ? '🪑 Dine In' : '🌐 Online Order'}
                </button>
              ))}
            </div>

            {/* Table number — only for dine-in */}
            {orderType === 'dine-in' && (
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: '#d4a017', display: 'block', marginBottom: 8, fontWeight: 'bold', fontSize: 14 }}>
                  What is your table number?
                </label>
                <input
                  type="number"
                  min="1"
                  placeholder="e.g. 5"
                  value={tableNumber}
                  onChange={(e) => { setTableNumber(e.target.value); setOrderError(''); }}
                  style={{
                    width: '100%', padding: '12px 14px', borderRadius: 8,
                    background: '#2d1500', color: '#f5e6d3',
                    border: `1px solid ${tableNumber ? '#d4a017' : '#3d2500'}`,
                    fontSize: 18, fontWeight: 'bold', boxSizing: 'border-box',
                  }}
                />
              </div>
            )}

            {orderType === 'online' && (
              <div style={{ background: '#1a2d1a', border: '1px solid #2d6a2d', borderRadius: 8, padding: 12, marginBottom: 16 }}>
                <p style={{ color: '#a8ffa8', fontSize: 13, margin: 0, textAlign: 'center' }}>
                  🌐 Your order will be prepared and ready for collection / delivery
                </p>
              </div>
            )}

            {/* Total */}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 16 }}>
              <span style={{ color: '#f5e6d3', fontSize: 18 }}>Total:</span>
              <span style={{ color: '#d4a017', fontSize: 22, fontWeight: 'bold' }}>£{cartTotal.toFixed(2)}</span>
            </div>

            {/* Error message */}
            {orderError && (
              <div style={{ background: '#3a0000', border: '1px solid #8b0000', borderRadius: 8, padding: 12, marginBottom: 12, color: '#ff8a8a', fontSize: 13 }}>
                ⚠️ {orderError}
              </div>
            )}

            {/* Place Order button */}
            {(() => {
              const canOrder = cart.length > 0 && !!selectedBranch && (orderType === 'online' || !!tableNumber);
              return (
                <>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={!canOrder || ordering}
                    style={{
                      width: '100%', padding: '16px 0',
                      background: canOrder ? '#8b0000' : '#3d2500',
                      color: '#f5e6d3', border: '2px solid #d4a017',
                      borderRadius: 10,
                      cursor: canOrder ? 'pointer' : 'not-allowed',
                      fontWeight: 'bold', fontSize: 18,
                      opacity: canOrder ? 1 : 0.5,
                    }}>
                    {ordering ? '⏳ Placing Order...' : '✅ Place Order'}
                  </button>
                  <p style={{ color: '#9e7e5e', fontSize: 12, textAlign: 'center', marginTop: 10 }}>
                    {!selectedBranch
                      ? '⚠️ Please select a branch first'
                      : orderType === 'dine-in' && !tableNumber
                      ? 'Enter your table number above to order'
                      : orderType === 'dine-in'
                      ? 'A member of staff will bring your order to your table'
                      : 'Your order will be sent to the kitchen'}
                  </p>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
}
