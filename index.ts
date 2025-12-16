/*
 * Claude Agent SDK hooks for quality checks
 * If you would like to get the input from the agent, uncomment the input variable below:

    import type {} from '@anthropic-ai/claude-agent-sdk'

    const input = await new Promise((resolve) => {
    let data = ''
    process.stdin.on('data', (chunk) => {
        data += chunk
    })
    process.stdin.on('end', () => resolve(JSON.parse(data)))
    })
  */

import {spawn} from 'node:child_process'

const runCommand = async (name: string, command: string[]): Promise<void> => {
  console.log(`Running ${name}...`)

  const [cmd, ...args] = command

  if (!cmd) {
    throw new Error('Command cannot be empty')
  }

  const exitCode = await new Promise<number | null>((resolve) => {
    const childProcess = spawn(cmd, args, {
      cwd: process.cwd(),
      stdio: 'inherit',
    })

    childProcess.on('close', resolve)
  })

  if (exitCode !== 0) {
    console.error(`${name} failed with exit code ${exitCode}`)
    throw new Error(`${name} failed`)
  }

  console.log(`${name} completed successfully`)
}

const main = async (): Promise<void> => {
  try {
    console.log('Running quality checks...')

    await runCommand('type-check', ['pnpm', 'run', 'type-check'])
    await runCommand('eslint', ['pnpm', 'run', 'eslint'])
    await runCommand('prettier', ['pnpm', 'run', 'prettier'])

    console.log('All quality checks passed!')
    process.exit(0)
  } catch {
    process.exit(2)
  }
}

main()
