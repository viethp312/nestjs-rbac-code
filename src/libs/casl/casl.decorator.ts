import { SetMetadata } from '@nestjs/common';

import { Action, AppAbility, Subjects } from './casl.factory';

export interface PolicyHandler {
  handle(ability: AppAbility): boolean;
}

export type PolicyHandlerCallback = (ability: AppAbility) => boolean;

export type PolicyHandlerType = PolicyHandler | PolicyHandlerCallback;

export const CHECK_POLICIES_KEY = 'check_policy';
export const CheckPolicies = (...handlers: PolicyHandlerType[]) =>
  SetMetadata(CHECK_POLICIES_KEY, handlers);

export class AppPolicyHandler implements PolicyHandler {
  constructor(
    private action: Action,
    private subject: Subjects,
  ) {}

  handle(ability: AppAbility) {
    return ability.can(this.action, this.subject);
  }
}
