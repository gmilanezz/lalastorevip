import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { NgClass, NgFor, NgIf } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CatalogItem, CatalogService } from '../../services/catalog.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';

interface HomeBrand {
  name: string;
  catalogs: string[];
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, RouterLink, ProductCardComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('productTrack') productTrack?: ElementRef<HTMLDivElement>;

  featuredProducts: Product[] = [];
  activeSlide = 0;
  activeAccordion: string | null = null;
  brands: HomeBrand[] = [];

  readonly slides = [
    {
<<<<<<< HEAD
      desktopImage: 'assets/esmeral/the-holiday-closet/38767-modelo-2.jpg',
      mobileImage: 'assets/esmeral/the-holiday-closet/38767-modelo-2.jpg',
      alt: 'Imagem do catálogo The Holiday Closet',
      link: '/catalogo/esmeral/The Holiday Closet'
    },
    {
      desktopImage: 'assets/mysk/summer-27/11320-modelo-1.jpg',
      mobileImage: 'assets/mysk/summer-27/11320-modelo-1.jpg',
      alt: 'Imagem do catálgo da Mysk',
      link: '/catalogo/Mysk/Summer 27'
=======
      desktopImage: 'assets/mysk/summer-26-10-26/11082-modelo-1.jpg',
      mobileImage: 'assets/mysk/summer-26-10-26/11082-modelo-1.jpg',
      alt: 'Imagem do catálogo The Greek Escape',
      link: '/catalogo/Kaele/The Greek Escape'
    },
    {
      desktopImage: 'assets/esmeral/night-edition-26-10/39727-modelo-1.jpg',
      mobileImage: 'assets/esmeral/night-edition-26-10/39727-modelo-1.jpg',
      alt: 'Imagem do catálgo Thaci Mesquita',
      link: '/catalogo/Esmeral/Thaci Mesquita'
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
    },
    {
      desktopImage: 'assets/esmeral/the-holiday-closet/39874-modelo-1.jpg',
      mobileImage: 'assets/esmeral/the-holiday-closet/39874-modelo-1.jpg',
      alt: 'Imagem do catálogo The Holiday Closet',
      link: '/catalogo/esmeral/The Holiday Closet'
    },
  ];

  private readonly heroImages = [
<<<<<<< HEAD
    'assets/esmeral/the-holiday-closet/39784-modelo-1.jpg',
    'assets/esmeral/the-holiday-closet/39875-modelo-1.jpg',
    'assets/esmeral/the-holiday-closet/38766-modelo-1.jpg',
    'assets/esmeral/the-holiday-closet/39803-modelo-1.jpg',
    'assets/mysk/summer-27/11300-modelo-5.jpg',
    'assets/mysk/summer-27/11313-modelo-3.jpg',
    'assets/mysk/summer-27/11317-modelo-1.jpg'
=======
    'assets/mysk/summer-26-10-26/11232-modelo-1.jpg',
    'assets/mysk/summer-26-10-26/11268-modelo-1.jpg',
    'assets/mysk/summer-26-10-26/11241-modelo-1.jpg',
    'assets/mysk/summer-26-10-26/11273-modelo-1.jpg',
    'assets/kaele/26-10-26/8330-modelo-1.jpg',
    'assets/kaele/26-10-26/8332-modelo-1.jpg',
    'assets/kaele/26-10-26/8347-modelo-1.jpg'
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
  ];

  readonly heroSlides = [...this.heroImages, ...this.heroImages];

  private intervalId: number | undefined;
  private catalogSubscription?: Subscription;

  constructor(
    private readonly productService: ProductService,
    private readonly catalogService: CatalogService
  ) {}

  ngOnInit(): void {
    const products = this.productService
      .getProducts()
      .filter(product => product.isActive);

    const catalogOne = products
      .filter(product =>
        product.brand?.trim().toLowerCase() === 'mysk' &&
<<<<<<< HEAD
        product.catalog?.trim().toLowerCase() === 'summer 27' &&
=======
        product.catalog?.trim().toLowerCase() === 'summer 26' &&
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
        product.images?.length > 1
      )
      .slice(0, 5);

    const catalogTwo = products
      .filter(product =>
        product.brand?.trim().toLowerCase() === 'esmeral' &&
<<<<<<< HEAD
        product.catalog?.trim().toLowerCase() === 'the holiday closet' &&
=======
        product.catalog?.trim().toLowerCase() === 'night edition' &&
>>>>>>> 17dc81fe6425cf9cba8799c7d7a0e8a1d5c598ca
        product.images?.length > 1
      )
      .slice(0, 5);

    this.featuredProducts = Array.from({ length: 5 }, (_, index) => [
      catalogOne[index],
      catalogTwo[index]
    ])
      .flat()
      .filter((product): product is Product => Boolean(product))
      .slice(0, 10);

  this.catalogSubscription = this.catalogService.catalogs$.subscribe((catalogs: CatalogItem[]) => {
    this.brands = this.groupCatalogsByBrand(catalogs);

    if (
      this.activeAccordion &&
      !this.brands.some(brand => brand.name === this.activeAccordion)
    ) {
      this.activeAccordion = null;
    }
  });

  this.startCarousel();
}

  ngOnDestroy(): void {
    if (this.intervalId) {
      window.clearInterval(this.intervalId);
    }

    this.catalogSubscription?.unsubscribe();
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
  }

  scrollProducts(direction: 'prev' | 'next'): void {
    const track = this.productTrack?.nativeElement;

    if (!track) {
      return;
    }

    const firstCard = track.querySelector('app-product-card') as HTMLElement | null;
    const gap = Number.parseInt(window.getComputedStyle(track).gap || '25', 10) || 25;
    const scrollAmount = (firstCard?.offsetWidth ?? 280) + gap;

    track.scrollBy({
      left: direction === 'next' ? scrollAmount : -scrollAmount,
      behavior: 'smooth'
    });
  }

  toggleAccordion(key: string): void {
    this.activeAccordion = this.activeAccordion === key ? null : key;
  }

  trackByProductId(_: number, product: Product): number {
    return product.id;
  }

  trackByHeroImage(index: number, image: string): string {
    return `${image}-${index}`;
  }

  trackByBrand(_: number, brand: HomeBrand): string {
    return brand.name;
  }

  trackByCatalog(_: number, catalog: string): string {
    return catalog;
  }

  private groupCatalogsByBrand(catalogs: CatalogItem[]): HomeBrand[] {
    const brandsMap = new Map<string, Set<string>>();

    catalogs.forEach(item => {
      const brandName = item.brand.trim();
      const catalogName = item.catalog.trim();

      if (!brandName || !catalogName) {
        return;
      }

      if (!brandsMap.has(brandName)) {
        brandsMap.set(brandName, new Set<string>());
      }

      brandsMap.get(brandName)?.add(catalogName);
    });

    return Array.from(brandsMap.entries())
      .map(([name, catalogsSet]) => ({
        name,
        catalogs: Array.from(catalogsSet).sort((a, b) =>
          a.localeCompare(b, 'pt-BR', { sensitivity: 'base' })
        )
      }))
      .sort((a, b) =>
        a.name.localeCompare(b.name, 'pt-BR', { sensitivity: 'base' })
      );
  }

  private startCarousel(): void {
    this.intervalId = window.setInterval(() => {
      this.activeSlide = (this.activeSlide + 1) % this.slides.length;
    }, 4500);
  }
}