import eslint from '@eslint/js';
import tseslint from 'typescript-eslint';
import angular from 'angular-eslint';

/**
 * Orden canonico de propiedades en los decoradores de Angular 22:
 * selector -> imports/inputs/outputs standalone -> changeDetection ->
 * template/estilos -> host/encapsulacion. El lint lo enforce.
 */
const DECORATOR_KEY_ORDER = {
  Component: [
    'selector',
    'imports',
    'inputs',
    'outputs',
    'changeDetection',
    'template',
    'templateUrl',
    'styles',
    'styleUrl',
    'styleUrls',
    'host',
    'encapsulation',
    'providers',
    'viewProviders',
  ],
  Directive: ['selector', 'inputs', 'outputs', 'host', 'providers'],
  Injectable: ['providedIn'],
  Pipe: ['name', 'standalone', 'pure'],
};

export default tseslint.config(
  {
    ignores: [
      'src/**/*.spec.ts',
      'src/**/*.test.ts',
      'src/test.ts',
      'vitest.config.ts',
      'dist/',
      '.angular/',
    ],
  },
  {
    files: ['**/*.ts'],
    extends: [
      eslint.configs.recommended,
      ...tseslint.configs.recommendedTypeChecked,
      ...tseslint.configs.stylisticTypeChecked,
      ...angular.configs.tsRecommended,
    ],
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'no-console': ['warn', { allow: ['warn', 'error'] }],
      'no-debugger': 'error',
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/no-unsafe-assignment': 'error',
      '@typescript-eslint/consistent-type-assertions': ['error', { assertionStyle: 'never' }],
      '@typescript-eslint/explicit-function-return-type': ['error', { allowExpressions: false }],
      '@typescript-eslint/no-magic-numbers': ['error', { ignore: [0, 1], ignoreArrayIndexes: true }],
      '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/prefer-readonly': 'error',
      '@typescript-eslint/no-floating-promises': 'error',
      '@typescript-eslint/no-var-requires': 'error',
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'],
      '@typescript-eslint/no-unnecessary-boolean-literal-compare': 'error',
      '@typescript-eslint/prefer-for-of': 'warn',

      // ===== Selectores y convenciones de clase =====
      '@angular-eslint/directive-selector': ['error', { type: 'attribute', prefix: 'app', style: 'camelCase' }],
      '@angular-eslint/component-selector': ['error', { type: 'element', prefix: 'app', style: 'kebab-case' }],
      '@angular-eslint/component-class-suffix': 'error',
      '@angular-eslint/directive-class-suffix': 'error',
      '@angular-eslint/use-component-selector': 'error',

      // ===== Standalone implicito (Angular 22: es el default) =====
      '@angular-eslint/prefer-standalone': ['error', { allowExplicitStandalone: false }],
      // inputs/outputs van como signals en la clase (input()/output()), no en metadata
      '@angular-eslint/no-inputs-metadata-property': 'error',
      '@angular-eslint/no-outputs-metadata-property': 'error',
      '@angular-eslint/no-queries-metadata-property': 'error',
      '@angular-eslint/no-input-rename': 'error',
      '@angular-eslint/no-output-rename': 'error',
      '@angular-eslint/no-output-native': 'error',
      '@angular-eslint/no-output-on-prefix': 'error',

      // ===== Signals y reactividad moderna =====
      '@angular-eslint/prefer-signals': 'error',
      '@angular-eslint/prefer-output-emitter-ref': 'error',
      '@angular-eslint/prefer-signal-model': 'error',
      '@angular-eslint/no-uncalled-signals': 'error',
      '@angular-eslint/computed-must-return': 'error',
      '@angular-eslint/reactive-context-must-read-signal': 'error',
      '@angular-eslint/prefer-output-readonly': 'error',
      '@angular-eslint/prefer-host-metadata-property': 'error',

      // ===== Inyeccion moderna (inject sobre constructor) =====
      '@angular-eslint/prefer-inject': 'error',
      '@angular-eslint/inject-at-top': 'error',
      '@angular-eslint/no-forward-ref': 'error',
      '@angular-eslint/no-attribute-decorator': 'error',
      '@angular-eslint/use-injectable-provided-in': 'error',

      // ===== Change detection: OnPush es default en Angular 22 =====
      '@angular-eslint/prefer-on-push-component-change-detection': 'error',
      '@angular-eslint/use-component-view-encapsulation': 'error',

      // ===== Ciclos de vida =====
      '@angular-eslint/use-lifecycle-interface': 'error',
      '@angular-eslint/contextual-lifecycle': 'error',
      '@angular-eslint/no-lifecycle-call': 'error',
      '@angular-eslint/no-empty-lifecycle-method': 'error',
      '@angular-eslint/no-async-lifecycle-method': 'error',
      '@angular-eslint/sort-lifecycle-methods': 'error',

      // ===== Estructura y orden del decorador =====
      '@angular-eslint/sort-keys-in-type-decorator': ['error', DECORATOR_KEY_ORDER],
      '@angular-eslint/consistent-component-styles': 'error',
      '@angular-eslint/component-max-inline-declarations': ['error', { template: 15, styles: 3, animations: 0 }],
      '@angular-eslint/no-pipe-impure': 'error',
      '@angular-eslint/no-global-document': 'error',
      '@angular-eslint/relative-url-prefix': 'error',
    },
  },
  {
    files: ['**/*.html'],
    extends: [
      ...angular.configs.templateRecommended,
      ...angular.configs.templateAccessibility,
    ],
    rules: {
      '@angular-eslint/template/no-negated-async': 'error',
      '@angular-eslint/template/conditional-complexity': ['error', { maxComplexity: 3 }],
      '@angular-eslint/template/prefer-control-flow': 'error',
      // imagenes: alt descriptivo obligatorio (accesibilidad)
      '@angular-eslint/template/alt-text': 'error',
      '@angular-eslint/template/no-distracting-elements': 'error',
      // estilos inline prohibidos: todo con Tailwind/DaisyUI
      '@angular-eslint/template/no-inline-styles': ['error', { allowNgStyle: false, allowBindToStyle: false }],
      '@angular-eslint/template/no-any': 'error',
      '@angular-eslint/template/no-autofocus': 'error',
      '@angular-eslint/template/no-positive-tabindex': 'error',
      '@angular-eslint/template/no-duplicate-attributes': 'error',
      '@angular-eslint/template/no-interpolation-in-attributes': 'error',
      '@angular-eslint/template/no-non-null-assertion': 'error',
      '@angular-eslint/template/table-scope': 'error',
    },
  }
);