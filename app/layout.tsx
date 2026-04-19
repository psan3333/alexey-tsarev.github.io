import "./app.css";
import "./i18n";
import { I18nProvider } from "./ui/I18nProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <I18nProvider>
                <body>{children}</body>
            </I18nProvider>
        </html>
    );
}
