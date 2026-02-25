import {
  AbilityBuilder,
  createMongoAbility,
  ExtractSubjectType,
  InferSubjects,
  MongoAbility,
} from '@casl/ability';
import { Injectable } from '@nestjs/common';

import { JwtPayload } from '@/libs/jwt/jwt.service';
import { Role, User } from '@/modules/user/user.entity';
import { Post, PostStatus } from '@/modules/post/post.entity';

export type Subjects = InferSubjects<typeof User | typeof Post> | 'all';

export enum Action {
  Manage = 'manage',
  Create = 'create',
  Read = 'read',
  Update = 'update',
  Delete = 'delete',
}

export type AppAbility = MongoAbility<[Action, Subjects]>;

@Injectable()
export class CaslAbilityFactory {
  createForUser(user: JwtPayload) {
    const { can, build } = new AbilityBuilder<AppAbility>(createMongoAbility);

    can(Action.Read, Post, { status: PostStatus.Published });

    const role = user.role;
    switch (role) {
      case Role.Admin:
        can(Action.Manage, 'all');
        break;
      case Role.Manager:
        can(Action.Manage, User);

        can(Action.Read, Post, {
          status: { $in: [PostStatus.Published, PostStatus.Archived] },
        });
        can(Action.Delete, Post, {
          status: { $in: [PostStatus.Published, PostStatus.Archived] },
        });
        break;
      case Role.User:
        can(Action.Read, User, { id: user.sub });
        can(Action.Update, User, { id: user.sub });

        can(Action.Read, Post, { userId: user.sub });
        can(Action.Update, Post, {
          userId: user.sub,
          status: PostStatus.Draft,
        });
        can(Action.Delete, Post, {
          userId: user.sub,
          status: PostStatus.Draft,
        });
        break;
      default:
        console.warn('[CASL] Unexpected role: ', role satisfies never);
    }

    return build({
      detectSubjectType: (item) =>
        item.constructor as ExtractSubjectType<Subjects>,
    });
  }
}
