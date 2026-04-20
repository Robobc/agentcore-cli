import { AccountMismatchError } from '../account.js';
import { describe, expect, it } from 'vitest';

describe('AccountMismatchError', () => {
  it('creates error with correct message format', () => {
    const err = new AccountMismatchError('111111111111', '222222222222', 'default');
    expect(err.message).toContain('AWS credentials are for account 111111111111');
    expect(err.message).toContain('target "default"');
    expect(err.message).toContain('configured for account 222222222222');
  });

  it('includes current and target account in message', () => {
    const err = new AccountMismatchError('123456789012', '987654321098', 'prod');
    expect(err.message).toContain('123456789012');
    expect(err.message).toContain('987654321098');
  });

  it('includes fix instructions in message', () => {
    const err = new AccountMismatchError('111111111111', '222222222222', 'default');
    expect(err.message).toContain('To fix this:');
    expect(err.message).toContain('Switch to credentials for account 222222222222');
    expect(err.message).toContain('update aws-targets.json');
  });

  it('has correct name property', () => {
    const err = new AccountMismatchError('111111111111', '222222222222', 'default');
    expect(err.name).toBe('AccountMismatchError');
  });

  it('is an instance of Error', () => {
    const err = new AccountMismatchError('111111111111', '222222222222', 'default');
    expect(err).toBeInstanceOf(Error);
  });

  it('stores account IDs and target name as properties', () => {
    const err = new AccountMismatchError('111111111111', '222222222222', 'staging');
    expect(err.currentAccount).toBe('111111111111');
    expect(err.targetAccount).toBe('222222222222');
    expect(err.targetName).toBe('staging');
  });
});

