import { Link } from "react-router-dom"

// inside the component, the render tail becomes:

const isInternal = typeof href === "string" && href.startsWith("/") && !target

if (isInternal) {
  return (
    <Link to={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  )
}
if (href) {
  return (
    <a href={href} target={target} className={classes}>
      {children}
    </a>
  )
}
return (
  <button type="button" onClick={onClick} disabled={disabled} className={classes}>
    {children}
  </button>
)