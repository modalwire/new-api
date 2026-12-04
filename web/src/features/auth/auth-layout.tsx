/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

const ICON_CDN = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@1.103.0/icons'
const MODELS = [
  { name: 'OpenAI', icon: 'openai', color: '#10A37F' },
  { name: 'Claude', icon: 'claude-color', color: '#D97757' },
  { name: 'Gemini', icon: 'gemini-color', color: '#4285F4' },
  { name: 'DeepSeek', icon: 'deepseek-color', color: '#4D6BFE' },
]
const GRID_BG = {
  backgroundImage:
    'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
  backgroundSize: '44px 44px',
}

function ModelChip({ name, icon, color }: (typeof MODELS)[number]) {
  return (
    <div className='bg-background flex items-center gap-3 rounded-xl border px-4 py-3 shadow-sm'>
      <span className='grid h-9 w-9 place-items-center rounded-lg border bg-white'>
        <img src={`${ICON_CDN}/${icon}.svg`} alt='' className='h-5 w-5' />
      </span>
      <span className='font-semibold'>{name}</span>
      <span className='ms-auto h-2 w-2 rounded-full' style={{ background: color }} />
    </div>
  )
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='relative grid min-h-svh lg:grid-cols-[1.1fr_1fr]'>
      <Link
        to='/'
        className='absolute top-4 left-4 z-10 flex items-center gap-2 transition-opacity hover:opacity-80 sm:top-8 sm:left-8'
      >
        <div className='relative h-8 w-8'>
          {loading ? (
            <Skeleton className='absolute inset-0 rounded-md' />
          ) : (
            <img src={logo} alt={t('Logo')} className='h-8 w-8 object-contain' />
          )}
        </div>
        {loading ? (
          <Skeleton className='h-6 w-24' />
        ) : (
          <span className='text-xl font-semibold'>{systemName}</span>
        )}
      </Link>

      <aside
        className='bg-muted/40 hidden flex-col justify-center border-e px-12 py-24 lg:flex xl:px-20'
        style={GRID_BG}
      >
        <div className='max-w-[520px]'>
          <span className='bg-background inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm'>
            <span className='flex gap-1'>
              {MODELS.map((m) => (
                <i key={m.name} className='h-1.5 w-1.5 rounded-full' style={{ background: m.color }} />
              ))}
            </span>
            让每一个想法，都能用上最好的 AI
          </span>
          <h2 className='mt-6 text-4xl leading-tight font-extrabold tracking-tight xl:text-5xl'>
            一个接口
            <br />
            用上主流 AI 模型
          </h2>
          <p className='text-muted-foreground mt-4 text-lg leading-relaxed'>
            注册后创建密钥，就能调用 GPT、Claude、Gemini、DeepSeek。用多少付多少。
          </p>
          <div className='mt-10 grid grid-cols-2 gap-3'>
            {MODELS.map((m) => (
              <ModelChip key={m.name} {...m} />
            ))}
          </div>
          <ul className='text-muted-foreground mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm'>
            {['一个密钥，所有模型通用', '用量随时可查', '按量付费'].map((x) => (
              <li key={x} className='flex items-center gap-2'>
                <span className='text-[#10A37F]'>✓</span>
                {x}
              </li>
            ))}
          </ul>
        </div>
      </aside>

      <div className='flex items-center justify-center px-4 pt-20 pb-10 sm:px-8 lg:pt-10'>
        <div className='bg-background w-full rounded-2xl border p-6 shadow-sm sm:w-[460px] sm:p-10'>
          <div className='flex flex-col justify-center space-y-2'>{children}</div>
        </div>
      </div>
    </div>
  )
}
