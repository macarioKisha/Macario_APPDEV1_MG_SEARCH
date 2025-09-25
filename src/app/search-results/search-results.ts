import { Component,OnChanges, SimpleChanges,Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-search-results',
  imports: [CommonModule],
  templateUrl: './search-results.html',
  styleUrl: './search-results.css'
})
export class SearchResults implements OnChanges, OnInit {
@Input() searchTerm: string = '';
 filteredResults: { title: string; description: string; url: string }[] = [];
  totalResults: number = 0;

 
  websites: { name: string; url: string; description: string }[] = [
  { 
    name: 'BLK Cosmetics', 
    url: 'https://blkcosmetics.com.ph/', 
    description: 'Filipino beauty brand offering affordable, high-quality makeup products suitable for local skin tones' 
  },
  { 
    name: 'Maybelline', 
    url: 'https://www.maybelline.com.ph/', 
    description: 'Global cosmetics giant known for drugstore-friendly makeup including famous mascaras and foundations' 
  },
  { 
    name: 'GRWM Cosmetics', 
    url: 'https://grwmcosmetics.com.ph/', 
    description: 'Local Philippine brand focused on everyday makeup essentials and skincare-makeup hybrid products' 
  },
  { 
    name: 'MAC Cosmetics', 
    url: 'https://www.maccosmetics.com/', 
    description: 'Professional-grade makeup brand popular among artists, known for bold pigments and extensive shade ranges' 
  },
  { 
    name: 'Loreal', 
    url: 'https://www.loreal.com/en/', 
    description: 'World-leading beauty company offering diverse range of cosmetics, skincare, and haircare products' 
  },
  { 
    name: 'Happy Skin', 
    url: 'https://happyskincosmetics.com/', 
    description: 'Philippine-based brand combining makeup with skincare benefits, creating gentle yet effective cosmetics' 
  },
  { 
    name: 'Fenty Beauty', 
    url: 'https://fentybeauty.com/en-ph', 
    description: 'Rihanna\'s inclusive beauty line famous for its extensive foundation shades and innovative formulas' 
  },
  { 
    name: 'Rare Beauty', 
    url: 'https://www.rarebeauty.com/', 
    description: 'Selena Gomez\'s mental health-focused beauty brand offering soft, blendable makeup for everyday wear' 
  }
];

  allResults: { title: string; description: string; url: string }[] = [
    { title: 'BLK Cosmetics', description: 'Official site of BLK Cosmetics - Affordable, high-quality makeup products for every skin tone.', url: 'https://blkcosmetics.com.ph/' },
    { title: 'Maybelline', description: 'Discover Maybelline\'s wide range of makeup products including foundation, mascara, lipstick, and more.', url: 'https://www.maybelline.com.ph/' },
    { title: 'GRWM Cosmetics', description: 'GRWM Cosmetics offers trendy and affordable makeup products for all skin types and tones.', url: 'https://grwmcosmetics.com.ph/' },
    { title: 'MAC Cosmetics', description: 'Explore MAC Cosmetics for professional-quality makeup products and tools used by artists worldwide.', url: 'https://www.maccosmetics.com/' },
    { title: 'Loreal', description: 'L\'Oreal Paris - Beauty products including skincare, haircare, makeup, and more for all your beauty needs.', url: 'https://www.loreal.com/en/' },
    { title: 'Happy Skin', description: 'Happy Skin - Clean, cruelty-free makeup and skincare products that make you feel good inside and out.', url: 'https://happyskincosmetics.com/' },
    { title: 'Fenty Beauty', description: 'Fenty Beauty by Rihanna - Inclusive makeup products for all skin tones and types.', url: 'https://fentybeauty.com/en-ph' },
    { title: 'Rare Beauty', description: 'Rare Beauty - Makeup products that celebrate individuality and promote self-expression.', url: 'https://www.rarebeauty.com/' }
  ]
  ngOnInit() {
    this.filteredResults = this.allResults;
    this.totalResults = this.allResults.length; 
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['searchTerm']) {
      const term = changes['searchTerm'].currentValue.toLowerCase();
      this.filteredResults = this.allResults.filter(result =>
        result.title.toLowerCase().includes(term) ||
        result.description.toLowerCase().includes(term)
      );    
      this.totalResults = this.filteredResults.length;
    } 
  }

  hasResults(): boolean {
    return this.filteredResults.length > 0; 
  };
}
