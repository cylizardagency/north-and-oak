// NORTH & OAK — services. Unique luxury imagery, no overlap with listings.
export const ACTIVITIES = [
  {
    slug: 'sales',
    title: 'Sales representation',
    img: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=2400&q=85',
    diff: 'Listing',
    duration: 'Avg. 87 days',
    body: 'We represent sellers of homes priced above $3M. Quietly when asked, publicly when it serves the price.',
    long: 'A focused sales practice that takes on roughly twelve listings a year at any one time. Pricing strategy is developed with comparable sales the agent owns the data on, not the public MLS feed. We pre-market to a contact list of qualified buyers and partner agents for the first three weeks before any public listing goes live. Average time to closing across the last three years is 87 days, with a list-to-sale ratio of 98.4 percent.',
    includes: ['Pricing strategy', 'Three-week private window', 'Photography and copy', 'Single point of contact'],
    price: 'Standard 2.5%',
  },
  {
    slug: 'acquisitions',
    title: 'Buyer representation',
    img: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=2400&q=85',
    diff: 'Acquiring',
    duration: 'Avg. 4 months',
    body: 'We work with buyers on a retainer basis. Most of what we close on is never listed publicly.',
    long: 'A handful of clients each year hire us to find a home that matches a specific brief, in a specific market, at a specific price band. We work the relationships in that market, identify properties before they list, and structure offers that win without overpaying. About sixty percent of the homes we close on for our buyer clients were never publicly listed. We are paid by the buyer on a retainer plus success fee, never by the seller.',
    includes: ['Detailed brief intake', 'Off-market sourcing', 'Inspection coordination', 'Closing through transfer'],
    price: 'Retainer + success fee',
  },
  {
    slug: 'property-care',
    title: 'Property care',
    img: 'https://images.unsplash.com/photo-1564540586988-aa4e53c3d799?auto=format&fit=crop&w=2400&q=85',
    diff: 'Ongoing',
    duration: 'Year round',
    body: 'For owners who live elsewhere most of the year. One number, one team, no surprises.',
    long: 'A small in-house team that looks after homes between owner visits. Weekly walkthroughs, climate and security monitoring, vendor coordination, package and mail, the gardener and the pool team and the housekeeper all on one calendar. Reports go out every Sunday with photos and any outstanding items, in writing. The team currently looks after fourteen properties across our four markets.',
    includes: ['Weekly walkthroughs', 'Vendor coordination', 'Climate monitoring', 'Sunday report'],
    price: 'From $1,800 / month',
  },
  {
    slug: 'interiors',
    title: 'Interior styling',
    img: 'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=2400&q=85',
    diff: 'Project',
    duration: '6 to 14 weeks',
    body: 'A small in-house design team that styles the homes we sell, and increasingly the homes we sold.',
    long: 'Started as a service to prepare listings for market. Most of the team is full-time and the same designers stay with the home through the sale. About a third of our buyers ask us to keep working with them after closing, on furniture, art, lighting, and the small things that get a house to feel finished. We do not run a design-build practice; we collaborate with architects of the buyer\'s choice on any structural work.',
    includes: ['Listing styling', 'Furniture procurement', 'Art and lighting consult', 'Move-in coordination'],
    price: 'Project rate, quoted',
  },
]

export const findActivity = (slug) => ACTIVITIES.find((a) => a.slug === slug)
