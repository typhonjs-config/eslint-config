import assert from 'node:assert/strict';
import test from 'node:test';
import definedTypes from '../rules/no-undefined-types/index.js';

test('definedTypes retains all historical yearly collections', () =>
{
   for (let year = 2016; year <= 2026; year++)
   {
      const previous = definedTypes(year - 1);
      const current = definedTypes(year);
      assert.deepEqual(current.slice(current.length - previous.length), previous);
      assert.equal(new Set(current).size, current.length);
   }
   assert.ok(definedTypes(2015).includes('Awaited'));
   assert.ok(definedTypes(2022).includes('RegExpIndicesArray'));
   assert.ok(definedTypes(2023).includes('Intl.NumberRangeFormatPart'));
   assert.ok(definedTypes(2024).includes('PromiseWithResolvers'));
   assert.ok(definedTypes(2025).includes('ReadonlySetLike'));
   assert.ok(definedTypes(2026).includes('Float16ArrayConstructor'));
});

test('definedTypes returns independent arrays and rejects unsupported years', () =>
{
   const result = definedTypes(2026);
   result.length = 0;
   assert.ok(definedTypes(2026).length > 0);
   for (const year of [2014, 2027, NaN, 2022.5, '2022', '__proto__', undefined])
   {
      assert.throws(() => definedTypes(year), /Unknown 'no-undefined-types' year/);
   }
});
