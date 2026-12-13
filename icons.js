const IC={
restaurants:'<path d="M3 18h18"/><path d="M4 18a8 8 0 0 1 16 0"/><path d="M12 10V7"/><path d="M10 7h4"/>',
cafes:'<path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><path d="M6 1v3M10 1v3M14 1v3"/>',
realestate:'<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2"/><path d="M10 21v-3h4v3"/>',
pharmacies:'<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
clinics:'<path d="M5 3v5a4 4 0 0 0 8 0V3"/><path d="M9 15v1a6 6 0 0 0 6 6 3 3 0 0 0 3-3v-3"/><circle cx="18" cy="13" r="2.2"/>',
companies:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
ecommerce:'<circle cx="9" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2 2h3l2.6 12.4a2 2 0 0 0 2 1.6h8.8a2 2 0 0 0 2-1.6L22 7H6"/>',
education:'<path d="M22 10L12 5 2 10l10 5 10-5z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/>',
beauty:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M18.5 15l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7.7-1.8z"/>',
fitness:'<path d="M4 9v6M8 6v12M16 6v12M20 9v6M8 12h8"/>',
hotel:'<path d="M3 21V4"/><path d="M3 9h15a3 3 0 0 1 3 3v9"/><path d="M3 17h18"/><path d="M7 9v8"/>',
factory:'<path d="M2 21h20"/><path d="M4 21V9l5 3.5V9l5 3.5V4h6v17"/>',
car:'<path d="M5 11l1.6-4.2A2 2 0 0 1 8.5 5.5h7a2 2 0 0 1 1.9 1.3L19 11"/><rect x="3" y="11" width="18" height="6" rx="1.5"/><circle cx="7.5" cy="17" r="1.6"/><circle cx="16.5" cy="17" r="1.6"/>',
entertainment:'<rect x="2" y="9" width="20" height="12" rx="2"/><path d="M2.5 9L21 4.5"/><path d="M7 7.8l2.6 1.7M12 6.5l2.6 1.7M17 5.2l2.6 1.7"/>',
events:'<path d="M2 9a3 3 0 0 1 0 6v3h20v-3a3 3 0 0 1 0-6V6H2v3z"/><path d="M13 6v2M13 11v2M13 16v2"/>',
homeservices:'<path d="M14.7 6.3a2 2 0 0 0 0 2.9l1 1a2 2 0 0 0 2.9 0l3-3a6.5 6.5 0 0 1-8.7 8.7l-6.4 6.4a2.1 2.1 0 0 1-3-3l6.4-6.4a6.5 6.5 0 0 1 8.7-8.7l-3 3z"/>',
finance:'<path d="M3 21h18"/><path d="M5 21V10M9.5 21V10M14.5 21V10M19 21V10"/><path d="M2 10l10-6 10 6z"/>',
legal:'<path d="M12 3v18M8 21h8"/><path d="M5 7h14"/><path d="M5 7l-2.5 6a3.2 3.2 0 0 0 5 0L5 7zM19 7l-2.5 6a3.2 3.2 0 0 0 5 0L19 7z"/>',
agri:'<path d="M12 21v-9"/><path d="M12 12c0-4-3-6-8-6 0 4 3 6 8 6z"/><path d="M12 12c0-4 3-6 8-6 0 4-3 6-8 6z"/>',
tech:'<rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/>',
org:'<path d="M17 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9.5" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M15.5 3.1a4 4 0 0 1 0 7.8"/>',
mental:'<path d="M12 4a6.5 6.5 0 0 0-6.5 6.5c0 1.8.8 3 1.4 4.2.5 1 .9 1.8.9 3.3h8.4c0-1.5.4-2.3.9-3.3.6-1.2 1.4-2.4 1.4-4.2A6.5 6.5 0 0 0 12 4z"/><path d="M9.5 21h5"/>'};
const svg=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(IC[k]||'')+'</svg>';
const G=[
['مطاعم','restaurants'],['كافيهات','cafes'],['عقارات','realestate'],['صيدليات','pharmacies'],['عيادات','clinics'],['شركات','companies'],
['متاجر إلكترونية','ecommerce'],['تعليم وتدريب','education'],['تجميل وعناية','beauty'],['جيم ورياضة','fitness'],['ضيافة وسياحة','hotel'],['صناعة ومخازن','factory'],['سيارات ونقل','car'],['ترفيه وإبداع','entertainment'],['فعاليات','events'],['خدمات منزلية','homeservices'],['مال وتأمين','finance'],['قانون وخدمات مهنية','legal'],['زراعة وطاقة','agri'],['تقنية وذكاء اصطناعي','tech'],['منظمات وجمعيات','org'],['صحة نفسية','mental']];
const LIVE=(window.BX&&window.BX.cats)?window.BX.cats.map(c=>c.id):['restaurants','cafes','realestate','pharmacies','clinics','companies','education','ecommerce','fitness','beauty','factory'];
const GIMG={restaurants:'assets/img/cat-restaurants.jpg',cafes:'assets/img/cat-cafes.jpg',realestate:'assets/img/cat-realestate.jpg',pharmacies:'https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=700&q=60',clinics:'assets/img/cat-clinics.jpg',companies:'https://images.unsplash.com/photo-1783581040348-2bfff0b1559d?auto=format&fit=crop&w=700&q=60',ecommerce:'assets/img/cat-ecommerce.jpg',education:'assets/img/cat-education.jpg',beauty:'assets/img/cat-beauty.jpg',fitness:'assets/img/cat-fitness.jpg',hotel:'assets/img/cat-hotel.jpg',factory:'assets/img/cat-factory.jpg',car:'https://images.unsplash.com/photo-1694025881942-b752102cee95?auto=format&fit=crop&w=700&q=60',entertainment:'https://images.unsplash.com/photo-1635400138431-0bbde4d01484?auto=format&fit=crop&w=700&q=60',events:'https://images.unsplash.com/photo-1560494667-2fd47f82c9db?auto=format&fit=crop&w=700&q=60',homeservices:'https://images.unsplash.com/photo-1454988501794-2992f706932e?auto=format&fit=crop&w=700&q=60',finance:'https://images.unsplash.com/photo-1763917009545-522ae5263954?auto=format&fit=crop&w=700&q=60',legal:'https://images.unsplash.com/photo-1571055931484-22dce9d6c510?auto=format&fit=crop&w=700&q=60',agri:'https://images.unsplash.com/photo-1711397651462-3b2a22f5cfc8?auto=format&fit=crop&w=700&q=60',tech:'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=700&q=60',org:'https://images.unsplash.com/photo-1628717341663-0007b0ee2597?auto=format&fit=crop&w=700&q=60',mental:'https://images.unsplash.com/photo-1714976694810-85add1a29c96?auto=format&fit=crop&w=700&q=60'};