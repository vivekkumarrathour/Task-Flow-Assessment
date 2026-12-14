import { useState, useEffect, useContext, createContext } from "react";

// Simple router implementation to avoid external dependency
const RouterContext = createContext(null);

function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error("useRouter must be used within a Router");
  }
  return context;
}

function Router({ children }) {
  const [pathname, setPathname] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = (to, options = {}) => {
    if (options.replace) {
      window.history.replaceState({}, "", to);
    } else {
      window.history.pushState({}, "", to);
    }
    setPathname(to);
  };

  return (
    <RouterContext.Provider value={{ pathname, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

function Route({ path, element, children }) {
  const { pathname } = useRouter();

  const matchPath = (routePath, currentPath) => {
    if (routePath === "*") return true;
    if (routePath === currentPath) return true;
    if (routePath.endsWith("*")) {
      const prefix = routePath.slice(0, -1);
      return currentPath.startsWith(prefix);
    }
    const routeParts = routePath.split("/").filter(Boolean);
    const currentParts = currentPath.split("/").filter(Boolean);
    if (routeParts.length !== currentParts.length) return false;
    return routeParts.every((part, i) => part.startsWith(":") || part === currentParts[i]);
  };

  const matched = matchPath(path, pathname);

  if (!matched) return null;

  if (element) return element;
  if (children) return children;
  return null;
}

function Routes({ children }) {
  const { pathname } = useRouter();
  const routes = Array.isArray(children) ? children : [children];

  for (const route of routes) {
    const routePath = route.props?.path;
    const matchPath = (routePath, currentPath) => {
      if (routePath === "*") return true;
      if (routePath === currentPath) return true;
      if (routePath?.endsWith("*")) {
        const prefix = routePath.slice(0, -1);
        return currentPath.startsWith(prefix);
      }
      if (!routePath) return false;
      const routeParts = routePath.split("/").filter(Boolean);
      const currentParts = currentPath.split("/").filter(Boolean);
      if (routeParts.length !== currentParts.length) return false;
      return routeParts.every((part, i) => part.startsWith(":") || part === currentParts[i]);
    };

    if (matchPath(routePath, pathname)) {
      return route.props?.element || route.props?.children || null;
    }
  }

  return null;
}

function Link({ to, children, replace = false, ...props }) {
  const { navigate } = useRouter();

  const handleClick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.button !== 0) return;
    if (props.target === "_blank") return;
    e.preventDefault();
    navigate(to, { replace });
  };

  return <a href={to} onClick={handleClick} {...props}>{children}</a>;
}

function NavLink({ to, children, className, ...props }) {
  const { pathname } = useRouter();
  const isActive = pathname === to || (to !== "/" && pathname.startsWith(to + "/"));

  const classNames = [
    className,
    isActive ? "active" : ""
  ].filter(Boolean).join(" ");

  return (
    <Link to={to} className={classNames} {...props}>
      {typeof children === "function" ? children({ isActive }) : children}
    </Link>
  );
}

function Navigate({ to, replace = false }) {
  const { navigate } = useRouter();
  useEffect(() => {
    navigate(to, { replace });
  }, [navigate, to, replace]);
  return null;
}

export { Router, Route, Routes, Link, NavLink, Navigate, useRouter };