import { createContext, useContext, useEffect, useState } from 'react';
const RouterContext = createContext({ path: '/', params: {}, navigate: () => { } });
function parseHash() {
    const hash = window.location.hash.replace(/^#/, '') || '/';
    const [path, query] = hash.split('?');
    const params = {};
    if (query) {
        new URLSearchParams(query).forEach((v, k) => { params[k] = v; });
    }
    return { path: path || '/', params };
}
export function RouterProvider({ children }) {
    const [state, setState] = useState(parseHash);
    useEffect(() => {
        const onHash = () => {
            setState(parseHash());
            window.scrollTo({ top: 0, behavior: 'instant' });
        };
        window.addEventListener('hashchange', onHash);
        return () => window.removeEventListener('hashchange', onHash);
    }, []);
    const navigate = (to) => {
        window.location.hash = to;
    };
    return <RouterContext.Provider value={{ ...state, navigate }}>{children}</RouterContext.Provider>;
}
export function useRouter() {
    return useContext(RouterContext);
}
export function Link({ to, children, className, onClick }) {
    const { navigate } = useRouter();
    return (<a href={`#${to}`} className={className} onClick={(e) => {
            e.preventDefault();
            onClick?.();
            navigate(to);
        }}>
      {children}
    </a>);
}
