import './globals.css';
export const metadata={title:'SkillTrace | The story after training',description:'A consent first prototype for following employment, income and retention after skill training.',robots:{index:false,follow:false},openGraph:{title:'SkillTrace',description:'Training ends. The story doesn’t.',images:['/favicon.svg']}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body><a className="skip" href="#main">Skip to content</a>{children}</body></html>}
