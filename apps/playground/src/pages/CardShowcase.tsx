import { Card, Button } from '@react-material/core'

export function CardShowcase() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1
          className="text-5xl font-bold mb-4"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Card
        </h1>
        <p
          className="text-xl opacity-70"
          style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
        >
          Material Design 3 Card component with filled, outlined, and elevated variants
        </p>
      </div>

      {/* Variants */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Variants
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-lg font-semibold mb-4">Filled (Default)</h3>
            <Card>
              <h3 className="text-xl font-bold mb-2">Filled Card</h3>
              <p className="opacity-70 mb-4">
                This is a filled card with a subtle background color. Perfect for grouping related content.
              </p>
              <Button size="small">Learn More</Button>
            </Card>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Outlined</h3>
            <Card variant="outlined">
              <h3 className="text-xl font-bold mb-2">Outlined Card</h3>
              <p className="opacity-70 mb-4">
                This card has a border and transparent background. Great for cleaner interfaces.
              </p>
              <Button size="small" variant="outlined">Learn More</Button>
            </Card>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Elevated</h3>
            <Card variant="elevated" elevation={2}>
              <h3 className="text-xl font-bold mb-2">Elevated Card</h3>
              <p className="opacity-70 mb-4">
                This card uses elevation to stand out from the surface. Ideal for important content.
              </p>
              <Button size="small">Learn More</Button>
            </Card>
          </div>
        </div>
      </section>

      {/* Elevation Levels */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Elevation Levels
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {[0, 1, 2, 3, 4, 5].map((level) => (
            <Card key={level} variant="elevated" elevation={level as 0 | 1 | 2 | 3 | 4 | 5}>
              <h4 className="font-bold mb-2">Elevation {level}</h4>
              <p className="text-sm opacity-70">
                Shadow level: {level}
              </p>
            </Card>
          ))}
        </div>
      </section>

      {/* Content Examples */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Content Examples
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Card */}
          <Card variant="elevated" elevation={1}>
            <img
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&h=400&fit=crop"
              alt="Product"
              className="mb-4 h-48 w-full object-cover rounded-lg"
            />
            <h3 className="text-2xl font-bold mb-2">Wireless Headphones</h3>
            <p className="opacity-70 mb-4">
              Premium sound quality with noise cancellation. Perfect for music lovers and professionals.
            </p>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">$99.99</span>
              <Button>Add to Cart</Button>
            </div>
          </Card>

          {/* Info Card */}
          <Card variant="outlined" className="h-full">
            <div className="flex items-start gap-4 h-full flex-col">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-xl flex-shrink-0" style={{ backgroundColor: 'oklch(var(--md-sys-color-primary))', color: 'oklch(var(--md-sys-color-on-primary))' }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="16" x2="12" y2="12"/>
                    <line x1="12" y1="8" x2="12.01" y2="8"/>
                  </svg>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Information</h3>
                  <p className="opacity-70">
                    This outlined card style is perfect for displaying informational content without drawing too much attention. It provides a clean and minimal look.
                  </p>
                </div>
              </div>
              <div className="self-end">
                <Button variant="text" size="small">Dismiss</Button>
              </div>
            </div>
          </Card>

          {/* Stats Card */}
          <Card variant="filled">
            <h3 className="text-lg font-semibold mb-4 opacity-70">Monthly Statistics</h3>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <div className="text-3xl font-bold mb-1">42K</div>
                <div className="text-sm opacity-60">Views</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">1.2K</div>
                <div className="text-sm opacity-60">Likes</div>
              </div>
              <div>
                <div className="text-3xl font-bold mb-1">350</div>
                <div className="text-sm opacity-60">Shares</div>
              </div>
            </div>
          </Card>

          {/* Action Card */}
          <Card variant="elevated" elevation={2}>
            <h3 className="text-xl font-bold mb-2">Complete Your Profile</h3>
            <p className="opacity-70 mb-4">
              Add more information to your profile to get better recommendations.
            </p>
            <div className="mb-4 h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'oklch(var(--md-sys-color-surface-variant))' }}>
              <div className="h-full w-3/4" style={{ backgroundColor: 'oklch(var(--md-sys-color-primary))' }}></div>
            </div>
            <div className="flex gap-2">
              <Button size="small">Complete Now</Button>
              <Button size="small" variant="text">Later</Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Image Cards */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Image Cards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card variant="elevated" elevation={2}>
            <img
              src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400&h=300&fit=crop"
              alt="Nature"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold mb-2">Mountain Landscape</h3>
            <p className="text-sm opacity-70">Beautiful peaks in the morning light</p>
          </Card>
          <Card variant="elevated" elevation={2}>
            <img
              src="https://images.unsplash.com/photo-1506748686214-e9df14d4d9d0?w=400&h=300&fit=crop"
              alt="Beach"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold mb-2">Ocean Paradise</h3>
            <p className="text-sm opacity-70">Tropical beach at sunset</p>
          </Card>
          <Card variant="elevated" elevation={2}>
            <img
              src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop"
              alt="City"
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            <h3 className="text-lg font-bold mb-2">Urban Architecture</h3>
            <p className="text-sm opacity-70">Modern city skyline</p>
          </Card>
        </div>
      </section>

      {/* Interactive Cards */}
      <section>
        <h2
          className="text-3xl font-bold mb-6"
          style={{
            fontFamily: 'var(--md-sys-typescale-font-family-accent)',
            color: 'oklch(var(--md-sys-color-on-surface))'
          }}
        >
          Interactive Cards
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            variant="outlined"
            className="cursor-pointer hover:shadow-lg transition-all"
            onClick={() => alert('Card 1 clicked!')}
          >
            <h3 className="text-lg font-bold mb-2">Clickable Card</h3>
            <p className="text-sm opacity-70">
              Click anywhere on this card to trigger an action
            </p>
          </Card>
          <Card
            variant="elevated"
            elevation={1}
            className="cursor-pointer hover:shadow-xl transition-all"
            onClick={() => alert('Card 2 clicked!')}
          >
            <h3 className="text-lg font-bold mb-2">Elevated Interactive</h3>
            <p className="text-sm opacity-70">
              Hover to see the elevation increase
            </p>
          </Card>
          <Card
            variant="filled"
            className="cursor-pointer hover:opacity-90 transition-all"
            onClick={() => alert('Card 3 clicked!')}
          >
            <h3 className="text-lg font-bold mb-2">Filled Interactive</h3>
            <p className="text-sm opacity-70">
              Hover for a subtle opacity change
            </p>
          </Card>
        </div>
      </section>
    </div>
  )
}
