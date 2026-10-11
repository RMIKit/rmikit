interface ComingSoonProps {
  componentName: string
  icon: string
}

export function ComingSoon({ componentName, icon }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="text-8xl mb-6">{icon}</div>
      <h1
        className="text-4xl font-bold mb-4"
        style={{
          fontFamily: 'var(--md-sys-typescale-font-family-accent)',
          color: 'oklch(var(--md-sys-color-on-surface))'
        }}
      >
        {componentName}
      </h1>
      <p
        className="text-xl opacity-60 max-w-md"
        style={{ color: 'oklch(var(--md-sys-color-on-surface))' }}
      >
        This component is coming soon. Check back later for implementation details and examples.
      </p>
    </div>
  )
}
