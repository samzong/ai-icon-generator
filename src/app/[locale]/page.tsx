import { cookies } from "next/headers"
import { hasAccess } from "@/lib/auth"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { IconGenerator } from "@/components/icon-generator"
import { getTranslations } from 'next-intl/server'

interface PageProps {
  searchParams: Promise<{ invalid?: string }>
  params: Promise<{ locale: string }>
}

export default async function Home({ params, searchParams }: PageProps) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'page' })
  
  if (!await hasAccess(await cookies())) {
    const invalid = (await searchParams).invalid === '1'
    return (
      <form action="/api/auth" method="post" className="mx-auto mt-16 grid max-w-sm gap-4 rounded-xl border bg-card p-6 shadow-sm">
        <h1 className="text-xl font-bold">{t('title')}</h1>
        <input type="hidden" name="locale" value={locale} />
        <div className="grid gap-2">
          <label htmlFor="code" className="text-sm font-medium">{t('accessCode')}</label>
          <Input id="code" name="code" type="password" autoComplete="current-password" required aria-invalid={invalid} />
          {invalid && <p role="alert" className="text-sm text-destructive">{t('invalidCode')}</p>}
        </div>
        <Button type="submit">{t('continue')}</Button>
      </form>
    )
  }

  return (
    <div className="container py-8">
      <div className="mx-auto max-w-[800px] space-y-8">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">{t('title')}</h1>
          <p className="text-muted-foreground">
            {t('subtitle')}
          </p>
        </div>
        <IconGenerator />
      </div>
    </div>
  )
}
