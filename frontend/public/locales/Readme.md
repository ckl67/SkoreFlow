# Translation

Based on i18next

First request for a file (language, namespace) → i18next-http-backend fetches the file and stores the JSON in memory.

All subsequent calls to t(...) instant retrieval from memory, without fetching.

Example

```ts
   <div className="flex flex-col gap-1">
          <span>{t('menu.home')}</span>
          <span>{t('menu.greeting', { name: 'Christian' })}</span>
        </div>
```
