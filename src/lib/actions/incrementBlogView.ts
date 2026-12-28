'use server';

import { FieldValue } from 'firebase-admin/firestore';

import { db, viewRef } from '@/lib/db';

export const incrementBlogView = async (slug: string) => {
  const ref = viewRef().doc(slug);

  const result = await db().runTransaction(async (t) => {
    const doc = await t.get(ref);

    if (doc?.exists) {
      t.update(ref, { currentViews: FieldValue.increment(1) });
      const currentViews = doc.data()?.currentViews;
      return typeof currentViews === 'number' ? currentViews + 1 : 1;
    } else {
      t.set(ref, { currentViews: 1 });
      return 1;
    }
  });

  return result;
};
