# Change Log

## [2.32.0](https://github.com/plantain-00/type-coverage/compare/v2.31.3...v2.32.0) (2026-12-29)
  
* feat: support ignoreCatch on the TypeScript 7.1 engine ([6dff298](https://github.com/plantain-00/type-coverage/commit/6dff298d5cadfcd9705852d0ae2b98f8e66000f4))
* feat: run content mappers on the TypeScript 7.1 engine ([1d4f6d7](https://github.com/plantain-00/type-coverage/commit/1d4f6d702b6d05343dee87b78390f98007e02668))
* chore: update typescript 7 ([765c13b](https://github.com/plantain-00/type-coverage/commit/765c13b6ffd81aaaa1268d192f0290d5714d5b22))

## [2.31.3](https://github.com/plantain-00/type-coverage/compare/v2.31.2...v2.31.3) (2026-12-12)
  
* fix: ci failure ([84bbc58](https://github.com/plantain-00/type-coverage/commit/84bbc589aa712331fd26c3772bc05e8268739833))
* feat: support strict mode on the TypeScript 7.1 engine ([e79f277](https://github.com/plantain-00/type-coverage/commit/e79f27796882dc9b1f1cbc9f19adbaec30bc277a))

## [2.31.2](https://github.com/plantain-00/type-coverage/compare/v2.31.1...v2.31.2) (2026-11-05)
  
* fix(cli): fail loudly when no files are measured instead of reporting 0 / 0 ([d50e137](https://github.com/plantain-00/type-coverage/commit/d50e1370703093df1862966ba35a6c49194ab936))
* fix(core): resolve a relative -p against the project dir so a non-cwd project is measured ([ae1806f](https://github.com/plantain-00/type-coverage/commit/ae1806f46cba683ff619db42df13fa08a9ec9542))

## [2.31.1](https://github.com/plantain-00/type-coverage/compare/v2.31.0...v2.31.1) (2026-10-31)
  
* chore: remove unused fast-glob ([7ea35c5](https://github.com/plantain-00/type-coverage/commit/7ea35c5c8a9068253bbf4d388a24f200a71507e0))
* fix: avoid recursive source discovery ([648b33d](https://github.com/plantain-00/type-coverage/commit/648b33d1a7da9df4582d01adda8ec5fc2d058d28))

## [2.31.0](https://github.com/plantain-00/type-coverage/compare/v2.30.4...v2.31.0) (2026-10-31)
  
* feat: check coverage with the TypeScript 7.1 API ([1a38373](https://github.com/plantain-00/type-coverage/commit/1a383738fa8f8ebb600d6fe0c02440d889a2cb52))

## [2.30.4](https://github.com/plantain-00/type-coverage/compare/v2.30.3...v2.30.4) (2026-10-14)
  
* chore: add test scripts ([91eb547](https://github.com/plantain-00/type-coverage/commit/91eb5470d28fc098bf8dfb90d07cdfb80e61bed6))
* fix: support ${configDir} template in tsconfig compilerOptions ([9e23956](https://github.com/plantain-00/type-coverage/commit/9e239566eede69ae0b6d33754b89be8256b70c01))

## [2.30.3](https://github.com/plantain-00/type-coverage/compare/v2.30.2...v2.30.3) (2026-10-03)
  
* fix: prevent stack overflow on self-referential type arguments ([f6d6100](https://github.com/plantain-00/type-coverage/commit/f6d6100195fa61959874dea5d8057e9f6a36ef03))

## [2.30.2](https://github.com/plantain-00/type-coverage/compare/v2.30.1...v2.30.2) (2026-09-29)
  
* fix: report a clear error when typescript lacks the compiler API ([b6e64b2](https://github.com/plantain-00/type-coverage/commit/b6e64b2ba36076d0d9fa58c08a7ef0ee3ca04463))

## [2.30.1](https://github.com/plantain-00/type-coverage/compare/v2.30.0...v2.30.1) (2026-07-26)
  
* fix: inherit file selection from extended tsconfig ([e45b30a](https://github.com/plantain-00/type-coverage/commit/e45b30ae0a5ea563b6778d251ce0dd755197b066))

## [2.30.0](https://github.com/plantain-00/type-coverage/compare/v2.29.7...v2.30.0) (2026-07-25)
  
* feat: add typescript 6 and 7 as peerDependencies ([d7d4c96](https://github.com/plantain-00/type-coverage/commit/d7d4c96aeea6d76518909f849d22c4af6960be33))
* chore: update dependencies ([4af1c3d](https://github.com/plantain-00/type-coverage/commit/4af1c3d972567a7d2a04e5313445dcc3cb3e4abc))

## [2.29.7](https://github.com/plantain-00/type-coverage/compare/v2.29.6...v2.29.7) (2024-10-15)
  
* fix: package import ([a06cdeb](https://github.com/plantain-00/type-coverage/commit/a06cdeb21c9b27fe23b74a4f0677ca963ce592ca))

## [2.29.6](https://github.com/plantain-00/type-coverage/compare/v2.29.5...v2.29.6) (2024-10-15)

## [2.29.5](https://github.com/plantain-00/type-coverage/compare/v2.29.2...v2.29.5) (2024-10-15)
  
* fix: reportUnusedIgnore false to disable reportUnusedIgnore when strict ([440cf06](https://github.com/plantain-00/type-coverage/commit/440cf06d55ca5febda91aa253548f3e75ac4587a))
* fix: ci failure ([906bc5b](https://github.com/plantain-00/type-coverage/commit/906bc5b784ccaafac988d392aa21fdf8c6786ba9))
* chore: update dependencies ([2ac5cf2](https://github.com/plantain-00/type-coverage/commit/2ac5cf21eb6f1524a7dc5f89e9840081869fc72a))

## [2.29.2](https://github.com/plantain-00/type-coverage/compare/v2.29.1...v2.29.2) (2024-08-23)
  
* fix: ts plugin prior diagnostics ([1c6af3b](https://github.com/plantain-00/type-coverage/commit/1c6af3bbe7bf16a819b39c5e999f5b3859a7f97e))

## [2.29.1](https://github.com/plantain-00/type-coverage/compare/v2.29.0...v2.29.1) (2024-07-09)
  
* fix: handle class static block delclaration ([367f9bd](https://github.com/plantain-00/type-coverage/commit/367f9bd2f659d3f63504ee14a3a0d16b03f7b5fd))
* chore: update dependencies ([051d7e5](https://github.com/plantain-00/type-coverage/commit/051d7e56a369453b976ef918db83863b6e133174))

## [2.29.0](https://github.com/plantain-00/type-coverage/compare/v2.28.2...v2.29.0) (2024-05-30)
  
* fix: remove args ([8632142](https://github.com/plantain-00/type-coverage/commit/8632142cfa00878df6257eacbbf42ad6b32a202e))
* feat: add color output option ([39ad59f](https://github.com/plantain-00/type-coverage/commit/39ad59f7b2524b9be0d0fc70195a15fe955978ae))
* ci: include lts node version matrix ([7636d03](https://github.com/plantain-00/type-coverage/commit/7636d03701ee1d9cd6b5b3b37fb5a63f8b25d7f1))

## [2.28.2](https://github.com/plantain-00/type-coverage/compare/v2.28.1...v2.28.2) (2024-04-29)
  
* fix: hide NaN% ([5e22e5b](https://github.com/plantain-00/type-coverage/commit/5e22e5b6633e8dd826cbf006452ee070cb5f2dd6))
* chore: update dependencies ([8854731](https://github.com/plantain-00/type-coverage/commit/8854731bffeeec192c832f0d41f6b926cf47c670))

## [2.28.1](https://github.com/plantain-00/type-coverage/compare/v2.28.0...v2.28.1) (2024-04-04)
  
* fix: --report-unused-ignore didn't count, enabled if --strict ([115b159](https://github.com/plantain-00/type-coverage/commit/115b159308f41742c172243b511e681c215dc953))

## [2.28.0](https://github.com/plantain-00/type-coverage/compare/v2.27.2...v2.28.0) (2024-04-03)
  
* feat: support --report-unused-ignore ([7de9fd9](https://github.com/plantain-00/type-coverage/commit/7de9fd9f5452108d21fed6280fcbd1df85d494c2))

## [2.27.2](https://github.com/plantain-00/type-coverage/compare/v2.27.1...v2.27.2) (2024-03-31)
  
* fix: unhandled accessor keyword ([9366a95](https://github.com/plantain-00/type-coverage/commit/9366a95cbb8bef68a7c4ccda42779f180ab6799e))
* chore: update typescript@5.4 ([1a4a4ff](https://github.com/plantain-00/type-coverage/commit/1a4a4ff43b2d67a4c953b5f0db63523cf87d70c4))
* chore: update dependencies ([c1c252f](https://github.com/plantain-00/type-coverage/commit/c1c252f9a5ae8eaea317112799bef70c78d1f1f0)) ([247d801](https://github.com/plantain-00/type-coverage/commit/247d801cb696077920a8ef7955c51beac2d77ed0)) ([8a325d2](https://github.com/plantain-00/type-coverage/commit/8a325d211138da75aa634f60b6b9dad327c1ee78))

## [2.27.1](https://github.com/plantain-00/type-coverage/compare/v2.27.0...v2.27.1) (2023-12-20)
  
* support tsconfig extends array ([3f93834](https://github.com/plantain-00/type-coverage/commit/3f938348e4f91ab519cbb3a38bb02c9b6f50ba6d))
* chore: update dependencies ([1798d6f](https://github.com/plantain-00/type-coverage/commit/1798d6f373f12b54c428d29e904e6e24922b9c0d)) ([dd48902](https://github.com/plantain-00/type-coverage/commit/dd489023867b0c43b008a15c230fc021953d2eb5))

## [2.27.0](https://github.com/plantain-00/type-coverage/compare/v2.26.4...v2.27.0) (2023-10-11)
  
* docs: --json-output ([8d394e7](https://github.com/plantain-00/type-coverage/commit/8d394e7c0fa481ec39d27c6ca71b3f3343bfa74b))
* Add JSON Output argument to CLI ([e9364af](https://github.com/plantain-00/type-coverage/commit/e9364afb64e6196d7417dba661f3b0da92a6aa61))
* chore: update dependencies ([5085b1e](https://github.com/plantain-00/type-coverage/commit/5085b1e1eeb9c88ea4ec98f1cd0a24e885262704))

## [2.26.4](https://github.com/plantain-00/type-coverage/compare/v2.26.3...v2.26.4) (2023-09-19)
  
* fix: deduplicate result from plugin ([885ef2e](https://github.com/plantain-00/type-coverage/commit/885ef2eb581e0b085a4b788f5b890b21052e9493))

## [2.26.3](https://github.com/plantain-00/type-coverage/compare/v2.26.2...v2.26.3) (2023-09-14)
  
* fix: report semantic before type checking ([3684c0a](https://github.com/plantain-00/type-coverage/commit/3684c0a5f42f96c8401a77ae703cf0763e9ed500))

## [2.26.2](https://github.com/plantain-00/type-coverage/compare/v2.26.1...v2.26.2) (2023-08-31)
  
* fix: unhandled satisfied expression ([1dee649](https://github.com/plantain-00/type-coverage/commit/1dee649b3d86a1a148f30c63e5974c5508069a1d))
* chore: update dependencies ([bf33237](https://github.com/plantain-00/type-coverage/commit/bf332378686de84c0d82838b25f7230bc7ab8e3f))

## [2.26.1](https://github.com/plantain-00/type-coverage/compare/v2.26.0...v2.26.1) (2023-08-25)
  
* Update `atLeast` or `is` if they are set to zero ([9971cc0](https://github.com/plantain-00/type-coverage/commit/9971cc098648243aa5b34d47c83821f5b897aa4f))
* chore: update dependencies ([39aa3b8](https://github.com/plantain-00/type-coverage/commit/39aa3b86cef98a091a67b2a212e4f7479fa08a67)) ([a3b359c](https://github.com/plantain-00/type-coverage/commit/a3b359c2821a6f2d089aa235529291a9fba012d6)) ([fed865a](https://github.com/plantain-00/type-coverage/commit/fed865a331911a581bffce02ef199a8f26149e66))
* fix: ci ([0bd5939](https://github.com/plantain-00/type-coverage/commit/0bd59395de0747f57d20ad8343008fb2e32413d6))

## [2.26.0](https://github.com/plantain-00/type-coverage/compare/v2.25.3...v2.26.0) (2023-05-24)
  
* feat: support --not-only-in-cwd ([f1cda0b](https://github.com/plantain-00/type-coverage/commit/f1cda0b785b7a814b32186b81302ba0217ecdd56))

## [2.25.3](https://github.com/plantain-00/type-coverage/compare/v2.25.2...v2.25.3) (2023-05-08)
  
* fix: drop use of minimatch@3 || 4 || 5 ([a7140b5](https://github.com/plantain-00/type-coverage/commit/a7140b538aeb37816a6ebf3a743109acd98dc8f8))
* chore: update dependencies ([b8a58fb](https://github.com/plantain-00/type-coverage/commit/b8a58fb7081ba66a8feab96a58eb3cd1232127a4))

## [2.25.2](https://github.com/plantain-00/type-coverage/compare/v2.25.1...v2.25.2) (2023-05-04)
  
* fix: support minimatch@9 ([c96e7f1](https://github.com/plantain-00/type-coverage/commit/c96e7f10e0d90263e62326bb11c969589c001e2e))

## [2.25.1](https://github.com/plantain-00/type-coverage/compare/v2.25.0...v2.25.1) (2023-05-04)
  
* fix: checking private identifier ([b56606b](https://github.com/plantain-00/type-coverage/commit/b56606b76665bec3a4f0d7fd55395c4f9cf7f5d8))
* chore: update dependencies ([2da9703](https://github.com/plantain-00/type-coverage/commit/2da9703c02a949b348760f9fe6ed55834687cf61))
* Also install `typescript` which is a peer dep ([b316a57](https://github.com/plantain-00/type-coverage/commit/b316a57811cf3b8f25f872354a7d0c506d0ecaaf))

## [2.25.0](https://github.com/plantain-00/type-coverage/compare/v2.24.1...v2.25.0) (2023-03-17)
  
* feat: support typescript@5 ([c8acac7](https://github.com/plantain-00/type-coverage/commit/c8acac74e07e4913a9ec2f78268fcd3e330b06b7))
* chore: update dependencies ([d992817](https://github.com/plantain-00/type-coverage/commit/d992817fadf9707a76b7f8d1d3bb07e124265169)) ([7d621b0](https://github.com/plantain-00/type-coverage/commit/7d621b069cd431be03cf69ad4eca075a29100497)) ([e1b87fd](https://github.com/plantain-00/type-coverage/commit/e1b87fd8dfe39bf460dbb3fe662adb55f2e4639f)) ([e66300c](https://github.com/plantain-00/type-coverage/commit/e66300c59845341c370ae8e7824d3fc9d52b8663)) ([050dbfd](https://github.com/plantain-00/type-coverage/commit/050dbfde391a0d4eaf4d5fcedf94746121077f9d)) ([178e6c5](https://github.com/plantain-00/type-coverage/commit/178e6c528d7bebe9ec680cdbcf00a765bad5b0eb))
* fix: remove npm mirror ([d22a568](https://github.com/plantain-00/type-coverage/commit/d22a5682598445065089cf5738b30bd79c3fbfef))

## [2.24.1](https://github.com/plantain-00/type-coverage/compare/v2.24.0...v2.24.1) (2022-11-21)
  
* fix: mkdir recursive ([cd0af19](https://github.com/plantain-00/type-coverage/commit/cd0af193f70e9c03f8f36aa79a2c448f4e1e5942))

## [2.24.0](https://github.com/plantain-00/type-coverage/compare/v2.23.0...v2.24.0) (2022-11-20)
  
* feat: support --cache-directory ([f04a347](https://github.com/plantain-00/type-coverage/commit/f04a3473125b694589dd8c84365592b3c6304716))
* chore: update dependencies ([cd60df0](https://github.com/plantain-00/type-coverage/commit/cd60df0aa34763c37f99716b794123923c4bfc38))

## [2.23.0](https://github.com/plantain-00/type-coverage/compare/v2.22.0...v2.23.0) (2022-11-11)
  
* feat: support check specific files ([9bf6ac8](https://github.com/plantain-00/type-coverage/commit/9bf6ac8b7025240787d72f9c9296c09313389067))
* chore: update dependencies ([f0afc7e](https://github.com/plantain-00/type-coverage/commit/f0afc7e10ebf087debf4f3843cd15d0f4f388971)) ([6d4e2cb](https://github.com/plantain-00/type-coverage/commit/6d4e2cb85697bbdde00e5e8feea1328a57b708e0)) ([9db3278](https://github.com/plantain-00/type-coverage/commit/9db32781a4ed82d6d2d6d180d7249c8e2e8ce08d)) ([f953c1b](https://github.com/plantain-00/type-coverage/commit/f953c1b453b2d913257f0be37ce04538118125df)) ([215c923](https://github.com/plantain-00/type-coverage/commit/215c923540d161a285be2d47da6060ab1f981f6e)) ([e00e52a](https://github.com/plantain-00/type-coverage/commit/e00e52a921c9e635639c9064bdae0bae1e117e48)) ([d319a92](https://github.com/plantain-00/type-coverage/commit/d319a92aa65418774284b0d1a9e9c78fa327cde0)) ([15179f9](https://github.com/plantain-00/type-coverage/commit/15179f9c2b428d114f655cc19cb4f430a421d5dc))
* docs: clarify --no-detail-when-failed usage ([35c9bb9](https://github.com/plantain-00/type-coverage/commit/35c9bb97dc38433ac2ca0d2aeecca48cd0f87d24))
* chore: reportSemanticError is not used by FileContext ([ed918f4](https://github.com/plantain-00/type-coverage/commit/ed918f4a41f3013e1640948a928c807b0867407c))

## [2.22.0](https://github.com/plantain-00/type-coverage/compare/v2.21.2...v2.22.0) (2022-07-10)
  
* feat: add --report-semantic-error ([c4b83ed](https://github.com/plantain-00/type-coverage/commit/c4b83ed47de0cdd1cdc1ea57e77bcc6f0fbea479))
* chore: update dependencies ([a753578](https://github.com/plantain-00/type-coverage/commit/a7535789bb8449483c10ea120c8805932adb592c))

## [2.21.2](https://github.com/plantain-00/type-coverage/compare/v2.21.1...v2.21.2) (2022-06-26)
  
* fix: prefer json file over same named dir ([31c56c5](https://github.com/plantain-00/type-coverage/commit/31c56c5e312657f8e06d48da1e8441a8554cc5f0))
* chore: update dependencies ([330e7a0](https://github.com/plantain-00/type-coverage/commit/330e7a08326b67ea44366bf3d3d9e9b73b4d41e7)) ([8ead29e](https://github.com/plantain-00/type-coverage/commit/8ead29ec2de19da8454da0934b53dc348eb52b87)) ([001f647](https://github.com/plantain-00/type-coverage/commit/001f647d77e3922707a2f90922f480efdc68da6c)) ([5c89a7f](https://github.com/plantain-00/type-coverage/commit/5c89a7f42ff973e0347b56c82db1a49de579d94e)) ([e45685c](https://github.com/plantain-00/type-coverage/commit/e45685c304e116ee3c14dffce628eeb1aec905f2)) ([8603549](https://github.com/plantain-00/type-coverage/commit/8603549fe3275c2fbf486796ec4e3a37cc35d475))
* docs: add --suppressError in README ([1e9e321](https://github.com/plantain-00/type-coverage/commit/1e9e321ca88743b2f1ff9467ed9cf0025629aa16))
* docs: minor readme update ([4a997a1](https://github.com/plantain-00/type-coverage/commit/4a997a110ef5eddc1af7f8b5f1164a1795dcbd9f))

## [2.21.1](https://github.com/plantain-00/type-coverage/compare/v2.21.0...v2.21.1) (2022-03-13)
  
* fix: relative path baseUrl resolves wrong path ([7e668d9](https://github.com/plantain-00/type-coverage/commit/7e668d9b4854534a8f09defeb906d3062e77c239))
* chore: update dependencies ([0b7d23a](https://github.com/plantain-00/type-coverage/commit/0b7d23ac7354015e7303baa36322dad36c100a6e)) ([d79b5d9](https://github.com/plantain-00/type-coverage/commit/d79b5d9e4aa3edc846a63cb59cdf94b91d5c08a2)) ([cfff886](https://github.com/plantain-00/type-coverage/commit/cfff8865a899663f30ec7ae473529e1d6e99aa45))
* chore: remove unused ts-lib-utils ([f9985a4](https://github.com/plantain-00/type-coverage/commit/f9985a4a48b6042ec03e7af357b3f702289788ca))

## [2.21.0](https://github.com/plantain-00/type-coverage/compare/v2.20.0...v2.21.0) (2022-02-02)
  
* feat: Object type and empty type is considered as any in --strict, and can be ingored by --ignore-object and --ignore-empty-type ([a290acc](https://github.com/plantain-00/type-coverage/commit/a290acc32e8f5497b662b2da2598ee255bdbdadb))
* chore: update dependencies ([ed791de](https://github.com/plantain-00/type-coverage/commit/ed791dee2ebce0113530d08a337af8b45ca71982))

## [2.20.0](https://github.com/plantain-00/type-coverage/compare/v2.19.1...v2.20.0) (2022-01-25)
  
* feat: support --update-if-higher ([68acc65](https://github.com/plantain-00/type-coverage/commit/68acc655215f6e577d5bf8d5d8320cb5c86cd03e))

## [2.19.1](https://github.com/plantain-00/type-coverage/compare/v2.19.0...v2.19.1) (2022-01-17)
  
* ignore BitInt literal ([5111739](https://github.com/plantain-00/type-coverage/commit/5111739689f51d14db5e7b19f0a2928a191f8841))
* chore: update dependencies ([30e1510](https://github.com/plantain-00/type-coverage/commit/30e1510d75c20a68411c049b549248c03ea56728)) ([b23723e](https://github.com/plantain-00/type-coverage/commit/b23723e7a2386e33bae3fcf5ed20864ce89f581a)) ([edb095f](https://github.com/plantain-00/type-coverage/commit/edb095f8a1621538db1e4a04b3eea61e8c02c38e)) ([0b16bea](https://github.com/plantain-00/type-coverage/commit/0b16beaf57918ecfa21c2ff7a4397b93b20417b0))

## [2.19.0](https://github.com/plantain-00/type-coverage/compare/v2.19.0-alpha.0...v2.19.0) (2021-11-05)

### [2.19.0-alpha.0](https://github.com/plantain-00/type-coverage/compare/v2.18.3...v2.19.0-alpha.0) (2021-10-28)
  
* feat: support --no-detail-when-failed ([1dc6e97](https://github.com/plantain-00/type-coverage/commit/1dc6e972f231b4a96b04225d4a1cdd043e6bd41d))

## [2.18.3](https://github.com/plantain-00/type-coverage/compare/v2.18.3-alpha.0...v2.18.3) (2021-10-27)

### [2.18.3-alpha.0](https://github.com/plantain-00/type-coverage/compare/v2.18.2...v2.18.3-alpha.0) (2021-10-27)
  
* fix: try to fix tsconfig json path ([dc51c8b](https://github.com/plantain-00/type-coverage/commit/dc51c8b0b98b229467547bbb88a11eb86d901151))
* chore: update dependencies ([ed3d4bd](https://github.com/plantain-00/type-coverage/commit/ed3d4bddd67761083c9225521f16907ce9d41946)) ([a052197](https://github.com/plantain-00/type-coverage/commit/a05219711e14bbb00cdeba002fd69d07325ada9a)) ([681ce8a](https://github.com/plantain-00/type-coverage/commit/681ce8a36370c14b16fa73213d55799883ad638c)) ([8cb76b2](https://github.com/plantain-00/type-coverage/commit/8cb76b2ad05a6e9aa0d455b691dc1920cc1c6475)) ([7e6e4f3](https://github.com/plantain-00/type-coverage/commit/7e6e4f3ccebad55245269d9a73ed2672fcf3dbb9))

## [2.18.2](https://github.com/plantain-00/type-coverage/compare/v2.18.1...v2.18.2) (2021-08-30)
  
* fix: remove warning of unhandled node kind 76 ([4379095](https://github.com/plantain-00/type-coverage/commit/43790955adea1e8499459bdbcb0799f348ea61af))
* Add ignoreUnread for VS Code plugin ([ee25c53](https://github.com/plantain-00/type-coverage/commit/ee25c53fc5c0189da0c57c02727c886910447b62))

## [2.18.1](https://github.com/plantain-00/type-coverage/compare/v2.18.0...v2.18.1) (2021-08-28)
  
* fix: remove warning of unhandled node kind 157 ([30138e7](https://github.com/plantain-00/type-coverage/commit/30138e766f29a4b10ecf315387d5b7c0d585c672))
* chore: update dependencies ([bbf1d5a](https://github.com/plantain-00/type-coverage/commit/bbf1d5ad1c26f4696c11634e29bd9767d293e69d)) ([6ef3cb0](https://github.com/plantain-00/type-coverage/commit/6ef3cb09ea0b66ebf7766d7b4e614ae0db3db029)) ([a014a2d](https://github.com/plantain-00/type-coverage/commit/a014a2d0372d114fc598b19973e7d0a4e574af9d)) ([86a8cbd](https://github.com/plantain-00/type-coverage/commit/86a8cbda85d35b7bbb53313a2ddee0c6b6ee7b0f)) ([1056596](https://github.com/plantain-00/type-coverage/commit/10565966a1c9aa81407a3b74e13dec08618f6e0d)) ([2a478c4](https://github.com/plantain-00/type-coverage/commit/2a478c4ad5d380e6f7e6540e0f1be4a1fda4c3ac)) ([f1e0378](https://github.com/plantain-00/type-coverage/commit/f1e03785c68fe540214eb4f5d723b2e811684a00)) ([8d39bb6](https://github.com/plantain-00/type-coverage/commit/8d39bb6b1fe8902f88f28f1f4c2f10b6da22eb0a))

## [2.18.0](https://github.com/plantain-00/type-coverage/compare/v2.17.5...v2.18.0) (2021-06-23)
  
* feat: update docs ([57d7f33](https://github.com/plantain-00/type-coverage/commit/57d7f338d5a488479b0e7a8dbbedd6de49acf284))
* Save coverage history on a target file ([f4099f8](https://github.com/plantain-00/type-coverage/commit/f4099f825a5c0ef532bb6dc53aa7130e2a720696))
* chore: update dependencies ([a5382fb](https://github.com/plantain-00/type-coverage/commit/a5382fbedfc93528a8014bdf52ae36e4c88c30bf)) ([392a03f](https://github.com/plantain-00/type-coverage/commit/392a03fac1dd69927e6d63dc412b90dae045f12a)) ([63b41d4](https://github.com/plantain-00/type-coverage/commit/63b41d4fd3ccd9f53c3d1de8176c71627baa149c)) ([edec147](https://github.com/plantain-00/type-coverage/commit/edec147aeea9f23c3c761a6e355f879c51fd2a10)) ([5b8391e](https://github.com/plantain-00/type-coverage/commit/5b8391e6b6295d62ab39dfd484b7ac51478ab381)) ([1f6eaef](https://github.com/plantain-00/type-coverage/commit/1f6eaefd68c4c0df54dd042945b9fb1c09987cba)) ([48f0c7f](https://github.com/plantain-00/type-coverage/commit/48f0c7f690d9e27090fccae35dceb04f4f48c63b)) ([0b183c6](https://github.com/plantain-00/type-coverage/commit/0b183c6947e934b6c9eb8a36cbafb25fc9d93f96))
* chore: deprecate travis ([31ac34b](https://github.com/plantain-00/type-coverage/commit/31ac34ba3ec30b8062bbf204d6f3bae69c5712bc))
* chore: update ci nodejs version ([f65c01f](https://github.com/plantain-00/type-coverage/commit/f65c01f784a0ea2449e87c535c1fe577ba674fcd))

## [2.17.5](https://github.com/plantain-00/type-coverage/compare/v2.17.4...v2.17.5) (2021-04-29)
  
* feat: report file position of warning ([5fc20aa](https://github.com/plantain-00/type-coverage/commit/5fc20aac36f16910ec833c7f1286dd097dfc3dc2))

## [2.17.4](https://github.com/plantain-00/type-coverage/compare/v2.17.3...v2.17.4) (2021-04-29)
  
* fix: remove warning of unhandled node kind 79 ([dfe0ef1](https://github.com/plantain-00/type-coverage/commit/dfe0ef12c84bd229898b28a3ab5bc238fa2dc6b1))
* chore: update dependencies ([ccd96de](https://github.com/plantain-00/type-coverage/commit/ccd96ded480e37a79992ae041307fa222194fa1b))

## [2.17.3](https://github.com/plantain-00/type-coverage/compare/v2.17.2...v2.17.3) (2021-04-24)
  
* fix: normalize path when fast-glob used on Windows ([b82ceee](https://github.com/plantain-00/type-coverage/commit/b82ceeec78103c1873251cd876fb2085c90233c0))
* chore: update dependencies ([1daf259](https://github.com/plantain-00/type-coverage/commit/1daf259745fce7051f32fc536b6cb39a22a88135)) ([66d979d](https://github.com/plantain-00/type-coverage/commit/66d979d7683f345c9580dbe68d202c83516dadaa))

## [2.17.2](https://github.com/plantain-00/type-coverage/compare/v2.17.1...v2.17.2) (2021-04-10)
  
* fix: fast-glob import ([ad1cbfc](https://github.com/plantain-00/type-coverage/commit/ad1cbfcdb18e7180c772d7db5dad386e9e82cff5))

## [2.17.1](https://github.com/plantain-00/type-coverage/compare/v2.17.0...v2.17.1) (2021-04-09)
  
* fix: replace glob with fast-glob to solve glob issue ([e17d765](https://github.com/plantain-00/type-coverage/commit/e17d765f8882e39a7cf6d1a6a85b80c74472eb5a))
* chore: update dependencies ([ca8a425](https://github.com/plantain-00/type-coverage/commit/ca8a425970a378cd2fcdc231f84f16565c5c0893)) ([dcdcbd0](https://github.com/plantain-00/type-coverage/commit/dcdcbd065e308e00169043cf08d54cb37bb72ccd)) ([39c8af4](https://github.com/plantain-00/type-coverage/commit/39c8af43d368f2a1cec8ab225f6e88ca90e8d42c))

## [2.17.0](https://github.com/plantain-00/type-coverage/compare/v2.16.5...v2.17.0) (2021-03-15)
  
* feat: support --show-relative-path ([8ec354c](https://github.com/plantain-00/type-coverage/commit/8ec354c5ca165511daa26a627ffc5b1593206717))
* chore: update dependencies ([338ffae](https://github.com/plantain-00/type-coverage/commit/338ffae22280364c527a2a910f2cfa0a93137410))
* Update README.md ([cb4239e](https://github.com/plantain-00/type-coverage/commit/cb4239e0ddafc15f2e3133ba33b4ff2aeb5b566c))

## [2.16.5](https://github.com/plantain-00/type-coverage/compare/v2.16.4...v2.16.5) (2021-02-28)
  
* feat: js file validation disabled by default ([13c4709](https://github.com/plantain-00/type-coverage/commit/13c470977c027dcf974fca656ddff1d0dccaa336))

## [2.16.4](https://github.com/plantain-00/type-coverage/compare/v2.16.3...v2.16.4) (2021-02-28)
  
* feat: add vscode configuration of not validating js file ([6a11a9a](https://github.com/plantain-00/type-coverage/commit/6a11a9ad8995d97a07215add7a7f252c2ccfb682))
* chore: update dependencies ([20ab419](https://github.com/plantain-00/type-coverage/commit/20ab419726e9ef9699ba2c059a4aa653a08fc063))

## [2.16.3](https://github.com/plantain-00/type-coverage/compare/v2.16.2...v2.16.3) (2021-02-25)
  
* fix: include and exclude inconsistency with typescript ([432fd5c](https://github.com/plantain-00/type-coverage/commit/432fd5cac41628a22b36b9f9eb98c774855b4c3b))

## [2.16.2](https://github.com/plantain-00/type-coverage/compare/v2.16.1...v2.16.2) (2021-02-24)
  
* fix: exclude only works when include exists ([0584375](https://github.com/plantain-00/type-coverage/commit/0584375e62290574ca4f41851e9a47e655999be3))

## [2.16.1](https://github.com/plantain-00/type-coverage/compare/v2.16.0...v2.16.1) (2021-02-23)
  
* fix: ignore flags work with cache ([fbc2424](https://github.com/plantain-00/type-coverage/commit/fbc242439dcae5e62e1d32b5fd6c3d0abd3ee376))

## [2.16.0](https://github.com/plantain-00/type-coverage/compare/v2.15.1...v2.16.0) (2021-02-22)
  
* feat: split strict flag ([2a4f62b](https://github.com/plantain-00/type-coverage/commit/2a4f62b468cd44c2a76e842ff7d168a6e859b84d))
* chore: update dependencies ([1a24073](https://github.com/plantain-00/type-coverage/commit/1a24073d718a12e46ea8b3ae2ce573770dd65d9d))

## [2.15.1](https://github.com/plantain-00/type-coverage/compare/v2.15.0...v2.15.1) (2021-02-17)
  
* fix: move getProjectRootNamesAndCompilerOptions to core and fix glob and minimatch usage error ([2ae2cbc](https://github.com/plantain-00/type-coverage/commit/2ae2cbc39e12c6394de88cb39c17c2374fd54c30))

## [2.15.0](https://github.com/plantain-00/type-coverage/compare/v2.14.9...v2.15.0) (2021-02-17)
  
* feat: disable esModuleInterop ([d487dec](https://github.com/plantain-00/type-coverage/commit/d487dec39e4a4e7161984ba4d566a211d860f3d9))
* chore: update dependencies ([c683df4](https://github.com/plantain-00/type-coverage/commit/c683df4a0700f9a38f8452be344d09c41c395983)) ([194c169](https://github.com/plantain-00/type-coverage/commit/194c169e9240a8a8a47272a6682083c5e909cb11)) ([7c6a2fb](https://github.com/plantain-00/type-coverage/commit/7c6a2fb46317f1a13581ccc203da8d5ab18ac1f6)) ([d81f127](https://github.com/plantain-00/type-coverage/commit/d81f127cb16fb9ba49eacb63b1bd4b4a94639a05)) ([2ae12ab](https://github.com/plantain-00/type-coverage/commit/2ae12ab0732312af724fac4cc221f228873da403))

## [2.14.9](https://github.com/plantain-00/type-coverage/compare/v2.14.8...v2.14.9) (2021-01-13)
  
* fix: remove warning of namespace export ([02a6917](https://github.com/plantain-00/type-coverage/commit/02a691761d7e4f3bb60e47d9b60735cf2983afd8))
* chore: update dependencies ([af37cb7](https://github.com/plantain-00/type-coverage/commit/af37cb72a50e9e117f54a6bef2f3b671bf09998b)) ([33bd228](https://github.com/plantain-00/type-coverage/commit/33bd228018312a87985764762114b2490beac8dd))

## [2.14.8](https://github.com/plantain-00/type-coverage/compare/v2.14.7...v2.14.8) (2020-12-26)
  
* fix: tsconfig files only included in root names with include ([06a7965](https://github.com/plantain-00/type-coverage/commit/06a79657f3c9727631a4cc981f7df3dccaa0a2d1))
* chore: update dependencies ([be08fc1](https://github.com/plantain-00/type-coverage/commit/be08fc15b295cd8e47d0606b50509a23782942b0))

## [2.14.7](https://github.com/plantain-00/type-coverage/compare/v2.14.6...v2.14.7) (2020-12-23)
  
* fix: tsconfig files always included in root names ([9be7b2a](https://github.com/plantain-00/type-coverage/commit/9be7b2a90d5415fc4cab34b3b267a97f6750ee98))
* chore: update dependencies ([556a391](https://github.com/plantain-00/type-coverage/commit/556a391cecee97fcf3905032c58937eea46b9680)) ([8c5b987](https://github.com/plantain-00/type-coverage/commit/8c5b98711e10207759687e7cf380b9b0eeff1945)) ([5e62e8e](https://github.com/plantain-00/type-coverage/commit/5e62e8e7f639a877b50ae7e97282de6d08049fa2))

## [2.14.6](https://github.com/plantain-00/type-coverage/compare/v2.14.5...v2.14.6) (2020-12-02)
  
* fix: warning of template literal type ([8d65897](https://github.com/plantain-00/type-coverage/commit/8d65897ac3feb668080aec7e2e8d58d6b5d80fcd))
* chore: update dependencies ([30f5eb8](https://github.com/plantain-00/type-coverage/commit/30f5eb8d835177d22c40e32d6965c2648ffe0c3d))

## [2.14.5](https://github.com/plantain-00/type-coverage/compare/v2.14.4...v2.14.5) (2020-11-22)
  
* fix: move project .json code out of catch ([31739b1](https://github.com/plantain-00/type-coverage/commit/31739b1c29c00ddfb5ddfdbd11ba0992ec9dbcea))

## [2.14.4](https://github.com/plantain-00/type-coverage/compare/v2.14.3...v2.14.4) (2020-11-22)
  
* fix: tsconfig.json extends without .json ([92330f1](https://github.com/plantain-00/type-coverage/commit/92330f1132b4677ced00a6356eb8e3387f7fc635))
* chore: update dependencies ([5a9dc48](https://github.com/plantain-00/type-coverage/commit/5a9dc482b4e4ff9322291c8ff3f1b25de33642ab))

## [2.14.3](https://github.com/plantain-00/type-coverage/compare/v2.14.2...v2.14.3) (2020-11-19)
  
* fix: remove warning of named tuple member ([d3b6d22](https://github.com/plantain-00/type-coverage/commit/d3b6d224f4d3bba75834a478ec3a8914b57b2852))
* chore: update dependencies ([162532c](https://github.com/plantain-00/type-coverage/commit/162532c6ebb0bfce9704b8608e9d0591503164b9)) ([bb26de1](https://github.com/plantain-00/type-coverage/commit/bb26de1a627d5cd60fc1b6939605c3c7395b41c7))

## [2.14.2](https://github.com/plantain-00/type-coverage/compare/v2.14.1...v2.14.2) (2020-10-31)
  
* Only respect top level base url ([1b5f6f3](https://github.com/plantain-00/type-coverage/commit/1b5f6f3c6dea27ef4ef4a6240cec19020eab572c))

## [2.14.1](https://github.com/plantain-00/type-coverage/compare/v2.14.0...v2.14.1) (2020-10-31)
  
* Respect user baseUrl for basePath ([2c000f2](https://github.com/plantain-00/type-coverage/commit/2c000f2b32d4c737f2788264cd3ec2346fac0f84))
* chore: update dependencies ([3fe24fa](https://github.com/plantain-00/type-coverage/commit/3fe24faf8ee7af673285337142f79f89fe591b14)) ([bf57bdc](https://github.com/plantain-00/type-coverage/commit/bf57bdc488b7e40f2ed1bdaae9cf0b1fe921161d)) ([0ef54ac](https://github.com/plantain-00/type-coverage/commit/0ef54ace59f165faada605fb78d18d0a42680c2c))
* fix: vscode plugin publish script ([73d735f](https://github.com/plantain-00/type-coverage/commit/73d735f17cc0072e4c36bda2b6a4e0a940c9d4e1))

## [2.14.0](https://github.com/plantain-00/type-coverage/compare/v2.13.4...v2.14.0) (2020-10-16)
  
* docs: add docs for --ignore-unread ([0136b30](https://github.com/plantain-00/type-coverage/commit/0136b30e4a7656eb6683bf802ccedf1d9579684f))
* Ignore unread anys ([a775102](https://github.com/plantain-00/type-coverage/commit/a7751020eda89dc8fdfbe75af41b95111e101385))
* chore: update dependencies ([61e15e7](https://github.com/plantain-00/type-coverage/commit/61e15e76f9d5c0477f8a5cc05f20a555b8a77923))

## [2.13.4](https://github.com/plantain-00/type-coverage/compare/v2.13.3...v2.13.4) (2020-10-08)

## [2.13.3](https://github.com/plantain-00/type-coverage/compare/v2.13.2...v2.13.3) (2020-10-08)
  
* fix: include foo as any ([d6c6efa](https://github.com/plantain-00/type-coverage/commit/d6c6efa2e2228270dbecc03b9c6478aeaf7cef20))
* chore: update dependencies ([eaca681](https://github.com/plantain-00/type-coverage/commit/eaca681b31a6677b47dbb546bcf669c370922431))

## [2.13.2](https://github.com/plantain-00/type-coverage/compare/v2.13.1...v2.13.2) (2020-09-29)
  
* chore: update dependencies ([a13a875](https://github.com/plantain-00/type-coverage/commit/a13a8758774b25713d04794eb241863ffe8836cb)) ([e899427](https://github.com/plantain-00/type-coverage/commit/e899427ba3ed408ce29399cd3fd2237eb6036c7e)) ([374104e](https://github.com/plantain-00/type-coverage/commit/374104e325cbe81359a1d494de61f399e515a811))
* fix: typeExpression may be undefined ([1187e3b](https://github.com/plantain-00/type-coverage/commit/1187e3bd920547133d7c4a40e3cf4ca3594bd213))
* fix: ci failure ([bea8bf3](https://github.com/plantain-00/type-coverage/commit/bea8bf3c240f9f7e9f58e1b580a50945b227efd0))

## [2.13.1](https://github.com/plantain-00/type-coverage/compare/v2.13.0...v2.13.1) (2020-09-13)
  
* feat: move in vscode plugin source code ([9ed4e05](https://github.com/plantain-00/type-coverage/commit/9ed4e057fd9898ae4405e1f70563dcd6ebc9329c))
* docs: add vscode plugin url ([5e4f73f](https://github.com/plantain-00/type-coverage/commit/5e4f73f4e7546d66d0714979499ca41d33108429))

## [2.13.0](https://github.com/plantain-00/type-coverage/compare/v2.12.1...v2.13.0) (2020-09-13)
  
* feat: add file any info kind, add configuration changed ([2500db6](https://github.com/plantain-00/type-coverage/commit/2500db6790b54609076afa7a9da96f0fe4b31630))

## [2.12.1](https://github.com/plantain-00/type-coverage/compare/v2.12.0...v2.12.1) (2020-09-12)
  
* fix: remove unused demo code ([7efbae2](https://github.com/plantain-00/type-coverage/commit/7efbae2d82aa79a0c6d4bafa6a6b4e2e4fb9f434))

## [2.12.0](https://github.com/plantain-00/type-coverage/compare/v2.11.0...v2.12.0) (2020-09-12)
  
* feat: support typescript language service plugin ([342ef9f](https://github.com/plantain-00/type-coverage/commit/342ef9fa8972a0f1c30789704722d38964b43690))
* chore: update dependencies ([6948291](https://github.com/plantain-00/type-coverage/commit/69482910b5aa8a3aafd9dcd94d8b40b19ffd2fb8))

## [2.11.0](https://github.com/plantain-00/type-coverage/compare/v2.10.0...v2.11.0) (2020-09-09)
  
* docs: improve docs for config in package.json ([1b618e2](https://github.com/plantain-00/type-coverage/commit/1b618e2f680a4cda5825f9ac9970382a51c4b077))
* Allow full configuration from package.json ([6c923e0](https://github.com/plantain-00/type-coverage/commit/6c923e0a15733a262ad5368cc6d39c52b82bc73d))
* chore: update dependencies ([dfe83b5](https://github.com/plantain-00/type-coverage/commit/dfe83b5886e2810e063b4581299a13962ef8141e)) ([49dd54a](https://github.com/plantain-00/type-coverage/commit/49dd54ac7f2e3bc1249c095eb5a86c105f62af3e))
* fix: add missing parserOptions ([cc277b7](https://github.com/plantain-00/type-coverage/commit/cc277b7e9a30a6c77fd3435eef3521023b890120))

## [2.10.0](https://github.com/plantain-00/type-coverage/compare/v2.9.0...v2.10.0) (2020-08-21)
  
* feat: support typescript 4 ([af4e57e](https://github.com/plantain-00/type-coverage/commit/af4e57efb9c13d58f94c7e0a964baf54cc3d7ac1))
* chore: update dependencies ([19cb081](https://github.com/plantain-00/type-coverage/commit/19cb0819e5c3c5cdccbed609fa2f0e62a68b7173)) ([4c97914](https://github.com/plantain-00/type-coverage/commit/4c9791405aa1c06ec5736d8d35e031dbc0bb3b46)) ([6a84c7f](https://github.com/plantain-00/type-coverage/commit/6a84c7fd1e7f5b46d98f41bf3029a087df8b545b)) ([a87ed3a](https://github.com/plantain-00/type-coverage/commit/a87ed3aa06b06bb9251bb94888211192715bdf81)) ([46ddedc](https://github.com/plantain-00/type-coverage/commit/46ddedcd515d8fc98ec01091e073f41f9d3953da))
* build: set publishConfig in package.json ([1631f84](https://github.com/plantain-00/type-coverage/commit/1631f84d4d45f1b60c59591411fe253ff409c12a))
* build: improve release script ([a0fdfb8](https://github.com/plantain-00/type-coverage/commit/a0fdfb83a767a6a26c3cdaa2f0352b84173c2042))
* fix: missing releasing bin ([807389a](https://github.com/plantain-00/type-coverage/commit/807389a647e4000bac5bba41528257b6049abaa5))
* docs: add contribute guide ([cd387c0](https://github.com/plantain-00/type-coverage/commit/cd387c08ea3d78d936493079c58a8621fd6a5b9d))
* docs: update changelog ([c816e6f](https://github.com/plantain-00/type-coverage/commit/c816e6feb102517e832a292934439cc2bef93778))
* chore: remove lerna and add changelog ([23111b3](https://github.com/plantain-00/type-coverage/commit/23111b3ed46e1b561ef0269e3cf096c0e9df7b54))

## [2.9.0](https://github.com/plantain-00/type-coverage/compare/v2.8.4...v2.9.0) (2020-07-17)
  
* feat: exclude safe type assertion in strict mode ([b76b2a3](https://github.com/plantain-00/type-coverage/commit/b76b2a36c5abc13959a3a04ef69811a526d3362a))
* docs: add github ci badge ([7af9e04](https://github.com/plantain-00/type-coverage/commit/7af9e04ec1e4176abf08528fb8d6aceeabf9ff94))
* chore: add CHANGELOG ([a0460d2](https://github.com/plantain-00/type-coverage/commit/a0460d2c0a0dd1bef513f3d0fde8dbd3d85322df))
* chore: update dependencies ([41b0c73](https://github.com/plantain-00/type-coverage/commit/41b0c7392ddf881a5fb0802cde360ba73d8a2074))
* chore: remove tsconfig.eslint.json ([b089d9d](https://github.com/plantain-00/type-coverage/commit/b089d9d335bb66d38e08851475d4e0107a375a3f))
* docs: add features history ([127e567](https://github.com/plantain-00/type-coverage/commit/127e5678e268eb2f4911727e57bc1c1df32303f2))
* chore: reuse tsconfig.json ([087435f](https://github.com/plantain-00/type-coverage/commit/087435f15a6cd0feb74cdaad59a05d50becd1822))

## [2.8.4](https://github.com/plantain-00/type-coverage/compare/v2.8.3...v2.8.4) (2020-07-05)
  
* fix: extends baseUrl should be same behavior with tsc ([1de7f4c](https://github.com/plantain-00/type-coverage/commit/1de7f4c26ba2b4dff2966750f080cd8385714fff))

## [2.8.3](https://github.com/plantain-00/type-coverage/compare/v2.8.2...v2.8.3) (2020-06-29)
  
* fix: check contextual type too to avoid false positive ([93399ff](https://github.com/plantain-00/type-coverage/commit/93399ff260dba519be87ef9cca234cb76fe50986))
* chore: remove commitlint ([dd21dcb](https://github.com/plantain-00/type-coverage/commit/dd21dcb10fe36cce1d35fb5d1ade1fedfa8262a8))
* chore: update dependencies ([f63467e](https://github.com/plantain-00/type-coverage/commit/f63467ee952c908b7c51abfd54d92566723b694a))
* refactor: improve performance ([e010657](https://github.com/plantain-00/type-coverage/commit/e01065747af9f487d5b51e1762d56afe33265a38))
* refactor: improve node narrow ([5c90bb4](https://github.com/plantain-00/type-coverage/commit/5c90bb43ecedc74f9441b8f5386b609f9560e530))

## [2.8.2](https://github.com/plantain-00/type-coverage/compare/v2.8.1...v2.8.2) (2020-06-21)
  
* fix: exclude foo as unknown in strict mode ([b6aa193](https://github.com/plantain-00/type-coverage/commit/b6aa193e4b73fb6c8ade0d80116589f51f325369))

## [2.8.1](https://github.com/plantain-00/type-coverage/compare/v2.8.0...v2.8.1) (2020-06-21)
  
* fix: exclude foo as const, count only when not ignored ([6d1d0ee](https://github.com/plantain-00/type-coverage/commit/6d1d0eebc0d963a45fbbc02747eb0da9caa2f779))
* fix: no cache and fix ci failure ([d406961](https://github.com/plantain-00/type-coverage/commit/d4069612de7c9136704fae505123a3ebaa96e7f8))

## [2.8.0](https://github.com/plantain-00/type-coverage/compare/v2.7.2...v2.8.0) (2020-06-20)
  
* feat: type assertion considered as uncovered in strict mode ([7837019](https://github.com/plantain-00/type-coverage/commit/783701910e56f8480c05d47e293e0e3da0fdd94e))
* chore: update dependencies ([54dee3f](https://github.com/plantain-00/type-coverage/commit/54dee3f9aeafc7d2f8fc13eb919d9c17d3bd807a))

## [2.7.2](https://github.com/plantain-00/type-coverage/compare/v2.7.1...v2.7.2) (2020-06-13)
  
* fix: extends baseUrl should be same behavior with tsc ([bafa939](https://github.com/plantain-00/type-coverage/commit/bafa939e02c3f05925fe5be36570d73301d58024))
* chore: update dependencies ([0d7b756](https://github.com/plantain-00/type-coverage/commit/0d7b756d708665b421e940fdcb0e6d2f7ee4ce11)) ([d52a6d4](https://github.com/plantain-00/type-coverage/commit/d52a6d4fb9f7ffb340bc0693af29a3b89fff0537))

## [2.7.1](https://github.com/plantain-00/type-coverage/compare/v2.7.0...v2.7.1) (2020-06-02)
  
* fix: extends from package ([376f9a6](https://github.com/plantain-00/type-coverage/commit/376f9a6ab2b4e2cfec2cb7165219622c633a8c30))
* chore: update dependencies ([7480471](https://github.com/plantain-00/type-coverage/commit/748047159cce281db388c10509d42c6cfae2e545))
* chore: clean code ([2f3cc83](https://github.com/plantain-00/type-coverage/commit/2f3cc83bc7c47b8806d83583c4b460f0b99b7885))
* chore: remove unused jasmine ([fe777bb](https://github.com/plantain-00/type-coverage/commit/fe777bb70fc64429c76cddf62b09a4a57ca3da22))

## [2.7.0](https://github.com/plantain-00/type-coverage/compare/v2.6.1...v2.7.0) (2020-05-25)
  
* docs: add docs for processAny ([61a3305](https://github.com/plantain-00/type-coverage/commit/61a33057d481771353fea2f619ff74f7525f68d4))
* chore: add processAny api ([13efcd3](https://github.com/plantain-00/type-coverage/commit/13efcd3654e9c8613ada7e203f2ac5955757fe68))
* chore: update dependencies ([8fde802](https://github.com/plantain-00/type-coverage/commit/8fde802a72416ce7af685c5afb5d2f8d8ed1ac7c))

## [2.6.1](https://github.com/plantain-00/type-coverage/compare/v2.6.0...v2.6.1) (2020-05-16)
  
* chore: support tslib@2 ([42e8179](https://github.com/plantain-00/type-coverage/commit/42e817949578b65aa32c42a24db345573320a142))
* chore: update dependencies ([4e325bd](https://github.com/plantain-00/type-coverage/commit/4e325bd4a0b62db8f7821065ad23c96b17ac9a83))

## [2.6.0](https://github.com/plantain-00/type-coverage/compare/v2.5.0...v2.6.0) (2020-05-11)
  
* feat: support --is and --update ([ad9b791](https://github.com/plantain-00/type-coverage/commit/ad9b791beaeccd71319a6121c01482148b67aa79))
* chore: update dependencies ([7df2903](https://github.com/plantain-00/type-coverage/commit/7df2903be610023c3a4759121aa2a18e33eec4f1))

## [2.5.0](https://github.com/plantain-00/type-coverage/compare/v2.4.3...v2.5.0) (2020-05-06)
  
* docs: add help doc ([2fdd8da](https://github.com/plantain-00/type-coverage/commit/2fdd8dab689e7ce8a488ffa3af406221787ef333))
* src: Add -h and --help ([91f4ff1](https://github.com/plantain-00/type-coverage/commit/91f4ff1186023a63df36b3f8a1e79748a8f030b7))
* chore: update dependencies ([3479efc](https://github.com/plantain-00/type-coverage/commit/3479efca409b9828a3496f5befab5e1c12befde3))

## [2.4.3](https://github.com/plantain-00/type-coverage/compare/v2.4.2...v2.4.3) (2020-05-01)
  
* chore: loose dependencies version ([759ce01](https://github.com/plantain-00/type-coverage/commit/759ce0181a503a5993dfa448a7905ecb6ca2670f))
* chore: update dependencies ([f6d1255](https://github.com/plantain-00/type-coverage/commit/f6d1255fc7107bef5ce70f3bd568950a9312caea)) ([14fb5ce](https://github.com/plantain-00/type-coverage/commit/14fb5ce61080427db4920ac54246c2bb723a4225)) ([76be57a](https://github.com/plantain-00/type-coverage/commit/76be57a28a81957e02d924a5275e5af42235508a)) ([3b3b182](https://github.com/plantain-00/type-coverage/commit/3b3b182d71a2528d0c38fcd6da20e4029a46cbef)) ([300e173](https://github.com/plantain-00/type-coverage/commit/300e173bc891c31cf4471025bbaa0023c1e9793f)) ([566db8a](https://github.com/plantain-00/type-coverage/commit/566db8a2655e90cd5ac30a9f957d036a75eff9d8))
* docs: fix image link ([8c7f8f7](https://github.com/plantain-00/type-coverage/commit/8c7f8f7197d7c9ab07daed96d7a223784b1dbb14))
* docs: add link to typescript-coverage-report ([775a3a5](https://github.com/plantain-00/type-coverage/commit/775a3a50110f3eeaf2c80dd8b42c835cb8a394ae))

## [2.4.2](https://github.com/plantain-00/type-coverage/compare/v2.4.1...v2.4.2) (2020-03-14)
  
* chore: update dependencies ([b8a4028](https://github.com/plantain-00/type-coverage/commit/b8a4028ab81ebe0f24581cd269c0944c69a38fe1)) ([0fa838b](https://github.com/plantain-00/type-coverage/commit/0fa838b3fc56b91c5ad8de8fe92b5b0a34e5a1f0))
* chore(deps): bump minimist from 1.2.0 to 1.2.2 ([f279d80](https://github.com/plantain-00/type-coverage/commit/f279d80987f9d93cc3eaab35c51d6be0d7803419))

## [2.4.1](https://github.com/plantain-00/type-coverage/compare/v2.4.0...v2.4.1) (2020-03-11)
  
* fix: exclude files that is outside of current working directory ([7dbb144](https://github.com/plantain-00/type-coverage/commit/7dbb144c167f92b3d14ae13d8b3bb7b9894a3f7e))
* chore: add github ci ([f20aa72](https://github.com/plantain-00/type-coverage/commit/f20aa7295ad5af96b9f8a62dd75674be016854f6))
* chore: update dependencies ([cb78a89](https://github.com/plantain-00/type-coverage/commit/cb78a894ea7b40c8c365591c876e6d359def6296)) ([22fe494](https://github.com/plantain-00/type-coverage/commit/22fe4944235eabfd71271f0fde13551bb051c0a7)) ([ebe5ca3](https://github.com/plantain-00/type-coverage/commit/ebe5ca31fd764dab36396d25533db602d6b99a18)) ([7346bb0](https://github.com/plantain-00/type-coverage/commit/7346bb07086e1ffd314ee70c5969e8001e1c52e2)) ([f82fdd0](https://github.com/plantain-00/type-coverage/commit/f82fdd0a20ba8aa0f0abddba4e6ee437310e0a47)) ([864186c](https://github.com/plantain-00/type-coverage/commit/864186cde6a2257c9e754bf91976767115a2231c)) ([349921a](https://github.com/plantain-00/type-coverage/commit/349921a7b56bd78b9154ba1645d95e8f3f386663)) ([fc2c6df](https://github.com/plantain-00/type-coverage/commit/fc2c6df3d049c549d85edd12ea7084a318e77772)) ([08b1f43](https://github.com/plantain-00/type-coverage/commit/08b1f431ffccb1dbfb693748ded63061143e8f37))
* Update README.md ([171daf3](https://github.com/plantain-00/type-coverage/commit/171daf3bd8cf0a24748f3a4dc1d8452c0b57f5c0))
* typo ([a8c50ec](https://github.com/plantain-00/type-coverage/commit/a8c50ec9409becdc2ded988006bffd515eb6cfe3))

## [2.4.0](https://github.com/plantain-00/type-coverage/compare/v2.3.1...v2.4.0) (2020-01-01)
  
* feat: add absolutePath option ([7dc2399](https://github.com/plantain-00/type-coverage/commit/7dc239907798859f0c5d9ce6a608c233faf543f5))
* fix: remove file path change ([c8abe38](https://github.com/plantain-00/type-coverage/commit/c8abe3804ffa146a1be865076531ae852d124333))
* chore: update dependencies ([e5a9783](https://github.com/plantain-00/type-coverage/commit/e5a9783b73f1a81a8970cbadbc7e5b74f0058323)) ([f6cf99e](https://github.com/plantain-00/type-coverage/commit/f6cf99e9c8ce1120ada7214e5716637d22f3590e)) ([2ca5240](https://github.com/plantain-00/type-coverage/commit/2ca5240a34c9d95d23ccc28d0876dc70a9431e82)) ([d794423](https://github.com/plantain-00/type-coverage/commit/d7944233cfe223e28951eb73badc0f6fc9490c29)) ([5252c69](https://github.com/plantain-00/type-coverage/commit/5252c693b8c6cf2d09ba2dc070e069526493fb19)) ([78aa18e](https://github.com/plantain-00/type-coverage/commit/78aa18e36dd2d29961f5fd1101af65ef3537abd7))

## [2.3.1](https://github.com/plantain-00/type-coverage/compare/v2.3.0...v2.3.1) (2019-11-18)
  
* fix: unhandled QuestionQuestionToken ([1b9e10c](https://github.com/plantain-00/type-coverage/commit/1b9e10ce29a91cb8d4092a937ca4c3238adea348))
* chore: update dependencies ([0e1f3ac](https://github.com/plantain-00/type-coverage/commit/0e1f3ac526fb162c9a25cbbd6e909b6e50e6fae0)) ([7c9627d](https://github.com/plantain-00/type-coverage/commit/7c9627d83253bd374fe1a8641e2ffbf558c40ece)) ([fc51df6](https://github.com/plantain-00/type-coverage/commit/fc51df65f9621562b8ac29a4c3445b0d161fbe3e)) ([ca19837](https://github.com/plantain-00/type-coverage/commit/ca1983720823bab30491f8e03584f6043c312de2)) ([8c4cc15](https://github.com/plantain-00/type-coverage/commit/8c4cc1597f1fe3de0c2ebd7cc5e3e740c34065dd)) ([82719ee](https://github.com/plantain-00/type-coverage/commit/82719eed98afbf0b2ab3e0d0267893e195030fb2)) ([93f87e6](https://github.com/plantain-00/type-coverage/commit/93f87e6a26bf2f247a609498a58fcee90d5ecfc8)) ([288fb4d](https://github.com/plantain-00/type-coverage/commit/288fb4d861b0d3accb6847a110a9f32ca8a4783b))

## [2.3.0](https://github.com/plantain-00/type-coverage/compare/v2.2.0...v2.3.0) (2019-09-13)
  
* feat(core api): added fileCounts with flag ([3019f48](https://github.com/plantain-00/type-coverage/commit/3019f48a4de3e98d8ced0f65708ccdacbaef4449))
* chore: update dependencies ([b40465c](https://github.com/plantain-00/type-coverage/commit/b40465ce39df086c584a1f0c07c822724bcc9757)) ([0917564](https://github.com/plantain-00/type-coverage/commit/0917564e84c9607834f7f3a34e6fff795ed33ff3)) ([867cf74](https://github.com/plantain-00/type-coverage/commit/867cf74bc9876de0b850783e588b131eeb68fe90)) ([03980ac](https://github.com/plantain-00/type-coverage/commit/03980acb6b67cfee13406da059eedf54118ba395)) ([2d1efa3](https://github.com/plantain-00/type-coverage/commit/2d1efa33bfcd7d06f12b08423a7ea900124bb180)) ([43bf257](https://github.com/plantain-00/type-coverage/commit/43bf25737ae1ca5fd407c1be922097cc2336fa63))
* chore: remove node-canvas dependencies ([0c30355](https://github.com/plantain-00/type-coverage/commit/0c30355e55e496ea98887416b3744cfd682019b8))

## [2.2.0](https://github.com/plantain-00/type-coverage/compare/v2.2.0-alpha.2...v2.2.0) (2019-07-31)
  
* fix: wrong extends for tsconfig.json in node_modules ([3e9c564](https://github.com/plantain-00/type-coverage/commit/3e9c564912fc319eff923cd171b6d2caa5c325b6))
* chore: update dependencies ([06b1c41](https://github.com/plantain-00/type-coverage/commit/06b1c41f8fc1c604710205254e68d9c2c0e02df6))
* docs: fix link to codechecks.io in README ([11107ec](https://github.com/plantain-00/type-coverage/commit/11107ec57956cdd50a4dee33e191af52af72b87c))

### [2.2.0-alpha.2](https://github.com/plantain-00/type-coverage/compare/v2.2.0-alpha.1...v2.2.0-alpha.2) (2019-07-23)
  
* fix: add missing publishing file ([d70f6a6](https://github.com/plantain-00/type-coverage/commit/d70f6a6179145f63fe396730a66c4e609fa70f8a))

### [2.2.0-alpha.1](https://github.com/plantain-00/type-coverage/compare/v2.2.0-alpha.0...v2.2.0-alpha.1) (2019-07-23)
  
* feat: add es target ([bf189cd](https://github.com/plantain-00/type-coverage/commit/bf189cdb7b4b7916437816d1468ab4224a9e585a))

### [2.2.0-alpha.0](https://github.com/plantain-00/type-coverage/compare/v2.1.0...v2.2.0-alpha.0) (2019-07-23)
  
* feat: add jsdoc util ([409c9e8](https://github.com/plantain-00/type-coverage/commit/409c9e8eddb89012628b7df1531d1c6b63cbdf47))
* chore: update dependencies ([0a9c3e5](https://github.com/plantain-00/type-coverage/commit/0a9c3e5fb8ff44220f504083041d84bc9afa2c9c))
* chore: remove unused yarn.lock ([ada07f9](https://github.com/plantain-00/type-coverage/commit/ada07f9fe7c5c373282462021f1a430e6eeb8c50))

## [2.1.0](https://github.com/plantain-00/type-coverage/compare/v2.0.4...v2.1.0) (2019-07-17)
  
* chore: use yarn workspaces ([92dbffc](https://github.com/plantain-00/type-coverage/commit/92dbffcd4a41572211c94d928e09964f3e169a8a))
* fix: ci failure ([0576777](https://github.com/plantain-00/type-coverage/commit/057677769e7e51f495bd251d788a13d9d21b47c4)) ([f124bef](https://github.com/plantain-00/type-coverage/commit/f124bef1783ebf65680ebd06e4f7915123e11b78))
* feat: extract ts-lib-utils package ([ba61be7](https://github.com/plantain-00/type-coverage/commit/ba61be737d5aee646ffe6a6332331756ba1cbc99))
* fix: lint error ([94385d4](https://github.com/plantain-00/type-coverage/commit/94385d492ecd124e7a6f190b4fcf687d7223e45c))
* chore: update dependencies ([864a21c](https://github.com/plantain-00/type-coverage/commit/864a21c8f89c9d2397ec0f7669eb7509e022f62e)) ([d8e79bf](https://github.com/plantain-00/type-coverage/commit/d8e79bf2a2158255d8de3cbb33603db6339d16f0))
* refactor: remove standard ([53db314](https://github.com/plantain-00/type-coverage/commit/53db3148c099ec8b3459b676da1458adb296486e))
* feat: add eslint rules ([815132a](https://github.com/plantain-00/type-coverage/commit/815132adb99abecbab8bd4de24b9b3551ee30322))
* refactor: use eslint instead of tslint ([5ad7db0](https://github.com/plantain-00/type-coverage/commit/5ad7db06e7c026f3c3a29bed6812dec01e40855b))
* docs: add info about type-coverage-watcher to the readme ([4bd0f8d](https://github.com/plantain-00/type-coverage/commit/4bd0f8d87729173a1c39de196fc3d4960950bc60))
* chore: update no-unused-export ([b227529](https://github.com/plantain-00/type-coverage/commit/b2275294d242e8e44ae89dcdf00c33581e439f93)) ([00e6c14](https://github.com/plantain-00/type-coverage/commit/00e6c1420f0e8cc743d84b9da832189703826aa1)) ([fbab1cf](https://github.com/plantain-00/type-coverage/commit/fbab1cfc746b4035696ae47dce9c4a4dbd6e7676))

## [2.0.4](https://github.com/plantain-00/type-coverage/compare/v2.0.3...v2.0.4) (2019-06-25)
  
* fix: warning of minimatch and ci failure ([40f7499](https://github.com/plantain-00/type-coverage/commit/40f7499f3c415afd6113850db7f42a8f381f4f7b))

## [2.0.3](https://github.com/plantain-00/type-coverage/compare/v2.0.2...v2.0.3) (2019-06-25)
  
* fix: minimatch as dependencies explicitly ([c14ff32](https://github.com/plantain-00/type-coverage/commit/c14ff32cd262f8cac568ef4e92010e5a056b7b39))
* chore: update dependencies ([4ab9248](https://github.com/plantain-00/type-coverage/commit/4ab92482e53689af771724209ea5fdb62505b45c)) ([fc0dcd9](https://github.com/plantain-00/type-coverage/commit/fc0dcd9d1015de40ba46b8b355afaa57418a1528)) ([813675e](https://github.com/plantain-00/type-coverage/commit/813675e9391dc32eb3dd676bf278a47dc00e3339)) ([183746c](https://github.com/plantain-00/type-coverage/commit/183746c8c312510cb6963e58580922e4ffbb30df))
* chore: remove more any in source code ([35179dd](https://github.com/plantain-00/type-coverage/commit/35179dd44ee6db59cb784023f16c116382b89114))
* docs: remove link of its vscode plugin ([97ad342](https://github.com/plantain-00/type-coverage/commit/97ad342950df3f665e291d70caac232f9f39553c))

## [2.0.2](https://github.com/plantain-00/type-coverage/compare/v2.0.1...v2.0.2) (2019-05-29)
  
* chore: update result cache ([8f5df36](https://github.com/plantain-00/type-coverage/commit/8f5df3615e27cfc49567e579fc4299ad9241b24e))
* fix: more strict percent count ([2535e7c](https://github.com/plantain-00/type-coverage/commit/2535e7cc58bc1fa2aa0dea5a4c7011369b30dbca))
* chore: update dependencies ([e4459aa](https://github.com/plantain-00/type-coverage/commit/e4459aa6f65cd480006d9b10bfbacd1b58b5ddc5)) ([058bba3](https://github.com/plantain-00/type-coverage/commit/058bba3676eb4e5494c354478db8eab8691096fe)) ([1f56677](https://github.com/plantain-00/type-coverage/commit/1f566772e0927698e0899998ebb7483abec4f457))
* chore: add missing lock file ([8f83461](https://github.com/plantain-00/type-coverage/commit/8f8346117605eda706671d0cbe253c5b57636a09))
* chore: add more README.md ([7624fc5](https://github.com/plantain-00/type-coverage/commit/7624fc59d4290a84787f30a8bc3818276fb6722e))

## [2.0.1](https://github.com/plantain-00/type-coverage/compare/v2.0.0...v2.0.1) (2019-04-30)
  
* fix: fix warning by not import everything in crypto module ([ee873f1](https://github.com/plantain-00/type-coverage/commit/ee873f1232b6d3c767b01473b607f758f4e81fd1))

## [2.0.0](https://github.com/plantain-00/type-coverage/compare/v1.14.0...v2.0.0) (2019-04-28)
  
* feat: split into 2 packages ([90d2f5b](https://github.com/plantain-00/type-coverage/commit/90d2f5bd8084d88770ab039159988fde8d4f0737))
* chore: update dependencies ([767aabc](https://github.com/plantain-00/type-coverage/commit/767aabc7a41e6b627956ac1b87e09ade726dc177))

## [1.14.0](https://github.com/plantain-00/type-coverage/compare/v1.13.0...v1.14.0) (2019-04-20)
  
* feat: support --ignore-files ([b40a3e7](https://github.com/plantain-00/type-coverage/commit/b40a3e78a56b21dd6bdee4e0c298676b037f7b19))
* chore: update dependencies ([3eef4cb](https://github.com/plantain-00/type-coverage/commit/3eef4cb87ff47bbba257cbb035550557c5aa4a53))

## [1.13.0](https://github.com/plantain-00/type-coverage/compare/v1.12.0...v1.13.0) (2019-04-17)
  
* feat: change `--ignoreCatch` to `--ignore-cache` ([8aded79](https://github.com/plantain-00/type-coverage/commit/8aded79541721e239f7c5a96fe56b66510c4a603))
* feat: add --ignore-catch functionality ([2620a65](https://github.com/plantain-00/type-coverage/commit/2620a6520d484efa43fd8a2b1bf96caacef4208e))
* chore: update dependencies ([1036002](https://github.com/plantain-00/type-coverage/commit/1036002c4ada562053cbcd98885ace9ee69536fd)) ([d335801](https://github.com/plantain-00/type-coverage/commit/d335801d1c1f1c4c33726bf612f489485d2b32a2)) ([bfd7cd5](https://github.com/plantain-00/type-coverage/commit/bfd7cd5d592509607c57653e4f9938a91dcb76ee))

## [1.12.0](https://github.com/plantain-00/type-coverage/compare/v1.11.0...v1.12.0) (2019-03-29)
  
* chore: update node cache ([17b9760](https://github.com/plantain-00/type-coverage/commit/17b97600a64e3b48d1fd5cf1f64a3662cf8d4521))
* fix: allFiles as set ([86e9011](https://github.com/plantain-00/type-coverage/commit/86e9011eca4cbc6de539ba93afbea7b762a6c1a0))
* feat: improve resolve dependencies performance ([ba079ee](https://github.com/plantain-00/type-coverage/commit/ba079ee59503772360a89db854c8ef72872af7b7))

## [1.11.0](https://github.com/plantain-00/type-coverage/compare/v1.10.0...v1.11.0) (2019-03-28)
  
* feat: improve cache performance ([4b24df5](https://github.com/plantain-00/type-coverage/commit/4b24df5227ea26cff68dc3d79318c304c90adace))
* chore: update dependencies ([1e6c786](https://github.com/plantain-00/type-coverage/commit/1e6c786ebe26895e2b69b9027579fd2aa18b8de5)) ([b3d7e69](https://github.com/plantain-00/type-coverage/commit/b3d7e69be67fd32be87fcc6aeed4f6a140b5a9b4)) ([a064bc3](https://github.com/plantain-00/type-coverage/commit/a064bc3a0756d798fa9c4364247823ac325b620f)) ([35763d6](https://github.com/plantain-00/type-coverage/commit/35763d6387c7e4bd9699963be8473325c33d939a))
* fix: typo ([5844b63](https://github.com/plantain-00/type-coverage/commit/5844b63166a1ed47c1d233dde86b519fea704021))
* docs: add exposed lint API ([3aac879](https://github.com/plantain-00/type-coverage/commit/3aac87991316b890e2a5d413732d38d04664da64))
* chore(docs): improve words ([c1b4f35](https://github.com/plantain-00/type-coverage/commit/c1b4f35f2c454992211f175c7985ae78f73576a7))
* chore(docs): improve doc format ([eda9979](https://github.com/plantain-00/type-coverage/commit/eda9979d2b722b8178118c0fd405321f3123b480))
* refactor: extract cache, checker, dependencies and ignore from core ([075a884](https://github.com/plantain-00/type-coverage/commit/075a8845b85a0a5e93de8a6bf662ef693d2128b6))

## [1.10.0](https://github.com/plantain-00/type-coverage/compare/v1.9.1...v1.10.0) (2019-02-17)
  
* feat: support --cache ([8b4d7c3](https://github.com/plantain-00/type-coverage/commit/8b4d7c34b215a826da8fc47a868ea0d6acee5e64))
* chore: update dependencies ([f36361e](https://github.com/plantain-00/type-coverage/commit/f36361ec04779dbf360cef352ef00692c034343c)) ([61af4e8](https://github.com/plantain-00/type-coverage/commit/61af4e8e5eb685d0700a56f46ed51a4668376090)) ([0cf4d51](https://github.com/plantain-00/type-coverage/commit/0cf4d510cf6ee01ecb68b6b7d2ec87635723ed02))

## [1.9.1](https://github.com/plantain-00/type-coverage/compare/v1.9.0...v1.9.1) (2019-01-30)
  
* fix: node_modules checked ([3488499](https://github.com/plantain-00/type-coverage/commit/34884991787dfb73f8c28374f1074fcda61ceef2))

## [1.9.0](https://github.com/plantain-00/type-coverage/compare/v1.8.0...v1.9.0) (2019-01-30)
  
* feat: support ingore-line and ignore-next-line ([3219a1e](https://github.com/plantain-00/type-coverage/commit/3219a1e0c5cb5c83c8bbf8d807d1d527d121728c))

## [1.8.0](https://github.com/plantain-00/type-coverage/compare/v1.7.0...v1.8.0) (2019-01-26)
  
* feat: check type argument recursively ([a391000](https://github.com/plantain-00/type-coverage/commit/a391000cfb3905c44ceadcf65dd4dfda614efddc))
* chore: update dependencies ([f9ffe83](https://github.com/plantain-00/type-coverage/commit/f9ffe8321423f31b11b12f4ac7bb437f593c5271))
* docs: fix typo ([49d8a7c](https://github.com/plantain-00/type-coverage/commit/49d8a7c765f49601ba8dfae73d8a1c7b3120a9ee))

## [1.7.0](https://github.com/plantain-00/type-coverage/compare/v1.6.2...v1.7.0) (2019-01-22)
  
* feat: add --strict to check identifier's type arguments ([ff4d0fe](https://github.com/plantain-00/type-coverage/commit/ff4d0feb8793fb1fc2140164ca00cfaf774cc404))
* chore: lazy calculate line and character ([8e46c93](https://github.com/plantain-00/type-coverage/commit/8e46c93ee2e2825aeb6c0ca191ef038cccb3924b))
* chore: update dependencies ([ac5f76f](https://github.com/plantain-00/type-coverage/commit/ac5f76fc154ed70183ac6785747d5c5a56ca23f2)) ([27bcf13](https://github.com/plantain-00/type-coverage/commit/27bcf13936806be189391d13a8c4bf016761f449)) ([89f4b71](https://github.com/plantain-00/type-coverage/commit/89f4b71f6c2165d10445e1b014a7641258107c8a)) ([8f247ba](https://github.com/plantain-00/type-coverage/commit/8f247ba65c64247c20341439ab4b58e31c0ef095)) ([eff7212](https://github.com/plantain-00/type-coverage/commit/eff72129147d37b21487add0e85fc3ab7911d098))
* docs: add FAQ ([f046e36](https://github.com/plantain-00/type-coverage/commit/f046e36f09472ba1cc0e7e2b042b9732c06e847a))

## [1.6.2](https://github.com/plantain-00/type-coverage/compare/v1.6.1...v1.6.2) (2018-12-15)
  
* fix: bigint keyword warning ([dcd5022](https://github.com/plantain-00/type-coverage/commit/dcd5022f575de680dc4749d0d7578f67b680bb84))
* chore: update dependencies ([d9db8c1](https://github.com/plantain-00/type-coverage/commit/d9db8c11b431109d7114bb48de5a2b445d341f82))

## [1.6.1](https://github.com/plantain-00/type-coverage/compare/v1.6.0...v1.6.1) (2018-12-14)
  
* chore: support typescript@2 ([8316214](https://github.com/plantain-00/type-coverage/commit/8316214fbf02d7628d323c7706a57de7d7e75f5b))

## [1.6.0](https://github.com/plantain-00/type-coverage/compare/v1.5.1...v1.6.0) (2018-12-14)
  
* chore: loose typescript version ([bda487b](https://github.com/plantain-00/type-coverage/commit/bda487bb9a38d9e21585498889729a1a3281c01a))

## [1.5.1](https://github.com/plantain-00/type-coverage/compare/v1.5.0...v1.5.1) (2018-12-05)
  
* chore: update dependencies ([dcb9c54](https://github.com/plantain-00/type-coverage/commit/dcb9c54536f9ece2ce2aa8a65791dc0cc1fbd366)) ([84dac27](https://github.com/plantain-00/type-coverage/commit/84dac278e14aff252f34570aa361cd83da5f8dee)) ([838530d](https://github.com/plantain-00/type-coverage/commit/838530d3d1d1302e18fd2b562e6283b7edaebdbb)) ([244ad8f](https://github.com/plantain-00/type-coverage/commit/244ad8f7bcb577c7845b32d9d016e10635f95c9f))

## [1.5.0](https://github.com/plantain-00/type-coverage/compare/v1.4.6...v1.5.0) (2018-11-13)
  
* feat: show detail when fails ([16b580c](https://github.com/plantain-00/type-coverage/commit/16b580c3c8a012010da23229a58e84055448a12f))

## [1.4.6](https://github.com/plantain-00/type-coverage/compare/v1.4.5...v1.4.6) (2018-11-13)
  
* feat: show absolute path in --detail mode, as link in console ([a56bea5](https://github.com/plantain-00/type-coverage/commit/a56bea5c765b2c8b0ad178a65b7123775aadc68e))
* chore: update dependencies ([29b7b00](https://github.com/plantain-00/type-coverage/commit/29b7b008529240c17c6c501cb85d66598f534318))

## [1.4.5](https://github.com/plantain-00/type-coverage/compare/v1.4.4...v1.4.5) (2018-11-05)
  
* fix: target error ([55ef5c7](https://github.com/plantain-00/type-coverage/commit/55ef5c71a96971760e4f0b80f1d31dbd7520a511))

## [1.4.4](https://github.com/plantain-00/type-coverage/compare/v1.4.3...v1.4.4) (2018-11-04)
  
* fix: improve default tsocnfig.json file ([1e6e938](https://github.com/plantain-00/type-coverage/commit/1e6e938cbdeb72d99334a9c8313fecce5835e483))

## [1.4.3](https://github.com/plantain-00/type-coverage/compare/v1.4.2...v1.4.3) (2018-11-04)
  
* fix: include default lib ([e39be81](https://github.com/plantain-00/type-coverage/commit/e39be81e6a2f85b93a1bc55d96d5d5a090f33554))

## [1.4.2](https://github.com/plantain-00/type-coverage/compare/v1.4.1...v1.4.2) (2018-11-03)
  
* feat: when tsconfig.json file not exist, use empty config ([b1d5480](https://github.com/plantain-00/type-coverage/commit/b1d548024f4e0ccf24332e04b2ee39689764dbb6))
* chore: update dependencies ([98ce1a3](https://github.com/plantain-00/type-coverage/commit/98ce1a32f438acb6857ba998b7f8a04fb7b5bb1b))

## [1.4.1](https://github.com/plantain-00/type-coverage/compare/v1.4.0...v1.4.1) (2018-11-02)
  
* feat: reuse program, return full path of root path ([cf4fa44](https://github.com/plantain-00/type-coverage/commit/cf4fa44f9cba20aa897cfb7e3b6340412d00c10f))
* fix: root path issue ([994488c](https://github.com/plantain-00/type-coverage/commit/994488c376dabd680c165e03299086f11fd559f6))
* fix: glob ignore ([292dacb](https://github.com/plantain-00/type-coverage/commit/292dacbcaf2001c7e52a996975a513e761b55992))
* docs: add vscode plugin url ([1b74afa](https://github.com/plantain-00/type-coverage/commit/1b74afa8a97c8899ea75c85559399aae3231b522))

## [1.4.0](https://github.com/plantain-00/type-coverage/compare/v1.3.2...v1.4.0) (2018-11-01)
  
* fix: file format ([c40f387](https://github.com/plantain-00/type-coverage/commit/c40f387c937f6cd94c08e695349adc8e6a555f63))
* feat: support only process part of sourceFiles ([93b8ffe](https://github.com/plantain-00/type-coverage/commit/93b8ffe74dc779b176123db6959654bdab3be0c8))
* fix: lint error, add badge in document ([278f4bd](https://github.com/plantain-00/type-coverage/commit/278f4bd14b3fb19abd07e461c30ab2f495309982))
* feat: the target can be in package.json ([6c7e4d7](https://github.com/plantain-00/type-coverage/commit/6c7e4d741c67172565ebbdd11735362521977353))
* feat: give more precise percent and more detailed error message ([0f94b02](https://github.com/plantain-00/type-coverage/commit/0f94b02d3bdef17002ba52dcef9cb80aea45ce98))
* feat: improve error message ([d194754](https://github.com/plantain-00/type-coverage/commit/d1947545cbce1569062a53e98acbc06b8b9b18a6))

## [1.3.2](https://github.com/plantain-00/type-coverage/compare/v1.3.1...v1.3.2) (2018-10-31)
  
* fix: add missing types ([d8b60af](https://github.com/plantain-00/type-coverage/commit/d8b60afba8d0f172d1e186ead8936a940bead6bc))

## [1.3.1](https://github.com/plantain-00/type-coverage/compare/v1.3.0...v1.3.1) (2018-10-31)
  
* fix: add import type handler ([b2a7a0b](https://github.com/plantain-00/type-coverage/commit/b2a7a0b246d09ddc5880725ef4a73d27a81a70d7))

## [1.3.0](https://github.com/plantain-00/type-coverage/compare/v1.3.0-alpha.2...v1.3.0) (2018-10-30)

### [1.3.0-alpha.2](https://github.com/plantain-00/type-coverage/compare/v1.3.0-alpha.1...v1.3.0-alpha.2) (2018-10-30)
  
* fix: path resolve error ([5b0d6dc](https://github.com/plantain-00/type-coverage/commit/5b0d6dcdef47865e0333bdd2626a2081841d439f))

### [1.3.0-alpha.1](https://github.com/plantain-00/type-coverage/compare/v1.3.0-alpha.0...v1.3.0-alpha.1) (2018-10-30)
  
* feat: export lint result object rather than in console ([c36d011](https://github.com/plantain-00/type-coverage/commit/c36d0115a13e4e2b3277ea6026c8926866032d13))

### [1.3.0-alpha.0](https://github.com/plantain-00/type-coverage/compare/v1.2.1...v1.3.0-alpha.0) (2018-10-29)
  
* feat: export lint function ([af46cbf](https://github.com/plantain-00/type-coverage/commit/af46cbf820bd8a9d73f63ce9f5cab4f167c588d3))
* chore: update dependencies ([6f5efdf](https://github.com/plantain-00/type-coverage/commit/6f5efdf52a9d52f3710923285a16ea3402520260)) ([5d315df](https://github.com/plantain-00/type-coverage/commit/5d315df0db0ad9c9bfc66f53cce23c8270ba03f4)) ([f7d85cf](https://github.com/plantain-00/type-coverage/commit/f7d85cf583e212daca54dff31b21f2ac08c2c97b)) ([cd60626](https://github.com/plantain-00/type-coverage/commit/cd6062624be6b4d5b7852da8c30e0b1750d5c221))

## [1.2.1](https://github.com/plantain-00/type-coverage/compare/v1.2.0...v1.2.1) (2018-09-30)
  
* chore: update dependencies ([c6b91a5](https://github.com/plantain-00/type-coverage/commit/c6b91a5c119cd8032d7b0cdd072bafe6d4814494)) ([c5999be](https://github.com/plantain-00/type-coverage/commit/c5999be058090daaea51ff89eb65adf116cffdd5)) ([078661e](https://github.com/plantain-00/type-coverage/commit/078661ec4e0eda2042b84fc6641d1c5ed093716d)) ([658e8e5](https://github.com/plantain-00/type-coverage/commit/658e8e541ea460d7b1723f19ac2126c4301d3b0c)) ([a898f6f](https://github.com/plantain-00/type-coverage/commit/a898f6fe829b83fe050e735855d275c34f01b589)) ([a83e090](https://github.com/plantain-00/type-coverage/commit/a83e090881fe554ba24b4ce1657c24c93ac933d3)) ([d52b753](https://github.com/plantain-00/type-coverage/commit/d52b7531b0613e6e2337c2171bf1f8f1a650ffd1)) ([d714b4a](https://github.com/plantain-00/type-coverage/commit/d714b4a51f8e0a34c9906286b4b33f33fee8cccc)) ([ada684d](https://github.com/plantain-00/type-coverage/commit/ada684d63b501fbab8b39ed100daed51d3a5b5c9))

## [1.2.0](https://github.com/plantain-00/type-coverage/compare/v1.1.0...v1.2.0) (2018-08-01)
  
* chore: typescript@3 ([9eb542c](https://github.com/plantain-00/type-coverage/commit/9eb542ca1ec6858f4d65efe7c460b0e35c48dc94))
* chore: update dependencies ([a27d8bd](https://github.com/plantain-00/type-coverage/commit/a27d8bd1a869d99b9fc22e933087c3b423ca0c73)) ([26d4357](https://github.com/plantain-00/type-coverage/commit/26d4357dcd15cea389d45a413b6e16f69554e49f)) ([1374a29](https://github.com/plantain-00/type-coverage/commit/1374a29ddc1bc668c20aafa4e08423bc6785feeb)) ([df7de5e](https://github.com/plantain-00/type-coverage/commit/df7de5e97978475965e41c5fd4b0295ed331d079)) ([012aad2](https://github.com/plantain-00/type-coverage/commit/012aad2a11b928c1eb1151663ce3264b49978e70)) ([a4d4b51](https://github.com/plantain-00/type-coverage/commit/a4d4b51e98af6607a857024a9fac781e620bbd86)) ([c78848f](https://github.com/plantain-00/type-coverage/commit/c78848f6c9de18cb2ed1d76d0363378bc8f265fc))
* Merge pull request #4 from sokra/patch-1 ([23fd96b](https://github.com/plantain-00/type-coverage/commit/23fd96baa8a4cd086631b1eb9a02efdd727a93f8))
* docs: fix install script ([7af81ff](https://github.com/plantain-00/type-coverage/commit/7af81ff9acdf2eb3375687d76aec19e0a25032e3))

## [1.1.0](https://github.com/plantain-00/type-coverage/compare/v1.0.12...v1.1.0) (2018-06-02)
  
* chore: update dependencies ([3b7fc80](https://github.com/plantain-00/type-coverage/commit/3b7fc80d268896653c0d0914fa3d54f09cd2a995))

## [1.0.12](https://github.com/plantain-00/type-coverage/compare/v1.0.11...v1.0.12) (2018-05-31)
  
* fix: included file path should be based on basename ([b707d8d](https://github.com/plantain-00/type-coverage/commit/b707d8d7c36436305f100a2f67d71f8256b935c3))

## [1.0.11](https://github.com/plantain-00/type-coverage/compare/v1.0.10...v1.0.11) (2018-05-29)
  
* fix: include can be glob ([2c30cc9](https://github.com/plantain-00/type-coverage/commit/2c30cc9c3ef1736e55290abeb2ca8b2078c7ffc7))
* chore: update dependencies ([a7c3908](https://github.com/plantain-00/type-coverage/commit/a7c39084f5e89e0a5b85e5822760a7a8549566b5)) ([28e52da](https://github.com/plantain-00/type-coverage/commit/28e52da8508cee5528514426c7996191de951404)) ([15cce08](https://github.com/plantain-00/type-coverage/commit/15cce0807552d1949a70fb0178be7626c625f3dc))
* fix: CI failure on windows ([c1b6e72](https://github.com/plantain-00/type-coverage/commit/c1b6e72703eb30125c300df8b6c6d0dd9357f5aa))
* build: move run test into test ([53a06bf](https://github.com/plantain-00/type-coverage/commit/53a06bf46c35ae6786b244ab412ba08c5bcc1096))
* build: add test script so I can run the CLI before released to npm ([6bebfd5](https://github.com/plantain-00/type-coverage/commit/6bebfd5f9ecc843b0aa310779eb6c5a077668795))

## [1.0.10](https://github.com/plantain-00/type-coverage/compare/v1.0.9...v1.0.10) (2018-05-10)
  
* fix: tslib as dependency explicitly ([23cfbad](https://github.com/plantain-00/type-coverage/commit/23cfbad3ead6950999ed8776861b3e5b5538a932))
* fix: no not need to check status ([e9abcdb](https://github.com/plantain-00/type-coverage/commit/e9abcdb6aba9914a161f330fe62f5f65c6c483e1))
* fix: CI failure on windows ([fdb91d7](https://github.com/plantain-00/type-coverage/commit/fdb91d759dc1a521d32d1e8a237bdae828de142b))

## [1.0.9](https://github.com/plantain-00/type-coverage/compare/v1.0.8...v1.0.9) (2018-05-09)
  
* fix: will report type coverage of the entry files and the dependencies too ([bf9c3e4](https://github.com/plantain-00/type-coverage/commit/bf9c3e447e3149363e3d5a5dd94652fbc32e9720))
* fix: missing `extends` support in tsconfig.json ([bce542e](https://github.com/plantain-00/type-coverage/commit/bce542e366edfef4b2f04be9f72f3733a73df22b))
* fix: CI failure ([d52b81e](https://github.com/plantain-00/type-coverage/commit/d52b81e05f61ddbd79f6edbf0948e0bffec3c012))
* build: use tslint-sonarts ([7f7e076](https://github.com/plantain-00/type-coverage/commit/7f7e076e20487e45a892498b61f084f869716e74))
* chore: update dependencies ([3791550](https://github.com/plantain-00/type-coverage/commit/379155089dc86f9a24f4864cc6ef0b3d310fc620)) ([b990030](https://github.com/plantain-00/type-coverage/commit/b990030ca756d71a02992ea7edcf91a7c9c5117d)) ([bc29ff0](https://github.com/plantain-00/type-coverage/commit/bc29ff0fdc194ca24660435f1f9271f670b31c0c)) ([5244299](https://github.com/plantain-00/type-coverage/commit/524429907995dd0fd6c5c9848cf421c372b59e4e)) ([9fa7fe8](https://github.com/plantain-00/type-coverage/commit/9fa7fe85d6829109a9f2504b27d5339d3c34aa03)) ([6f48d69](https://github.com/plantain-00/type-coverage/commit/6f48d69a4680c11dc341055c985a246a274c9d06)) ([745f524](https://github.com/plantain-00/type-coverage/commit/745f524108edae2d67d6438699d99554d820f08f)) ([32f5edd](https://github.com/plantain-00/type-coverage/commit/32f5edd7e08465860bbf4985022b566dd603a0c5)) ([2d5660a](https://github.com/plantain-00/type-coverage/commit/2d5660a899c45f94a120e754703025e568de8a5d)) ([f00199f](https://github.com/plantain-00/type-coverage/commit/f00199ff7ca439ec416bee185a803f35dbbcc40a)) ([df90678](https://github.com/plantain-00/type-coverage/commit/df9067823d9edb7f1e63affdb2a9f087981a9b66)) ([1c99eec](https://github.com/plantain-00/type-coverage/commit/1c99eec6ec9824528bf2533a8ec26e14ac08d2e9)) ([254b010](https://github.com/plantain-00/type-coverage/commit/254b010864c4de66295a678c640aab906f3b277c)) ([cbd1df6](https://github.com/plantain-00/type-coverage/commit/cbd1df6da313dbb8b6f0852584d4c911f7acb85e)) ([2abde40](https://github.com/plantain-00/type-coverage/commit/2abde406a5e9bf548e7e9c9ebd24422917ab34f0)) ([7c85a0b](https://github.com/plantain-00/type-coverage/commit/7c85a0b2e5e0f0006f13904622e1ae11e1311a41))
* refactor: clean tsconfig.json ([b395334](https://github.com/plantain-00/type-coverage/commit/b395334746ad1ec691086c52033b00139e5a95c4))
* refactor: use tslint-config-standard as lint rule ([287fd13](https://github.com/plantain-00/type-coverage/commit/287fd13f90066ea68caa5efac8732a81c34053c5))

## [1.0.8](https://github.com/plantain-00/type-coverage/compare/v1.0.7...v1.0.8) (2018-01-16)
  
* fix: include not work in tsconfig.json ([65d38ea](https://github.com/plantain-00/type-coverage/commit/65d38ea43f3c8618b15e4d4898e28ec76a839813))

## [1.0.7](https://github.com/plantain-00/type-coverage/compare/v1.0.6...v1.0.7) (2018-01-15)
  
* fix: error caused when sourceFile is undefined ([9234fc8](https://github.com/plantain-00/type-coverage/commit/9234fc8d9ec20c3b7fe60068d1b1cd9d26dcc2f4))
* docs: add description ([7b51edb](https://github.com/plantain-00/type-coverage/commit/7b51edb54d9b70953f3a9999a3f2fa303c9d4021))

## [1.0.6](https://github.com/plantain-00/type-coverage/compare/v1.0.5...v1.0.6) (2018-01-14)
  
* fix: incomparable compiler options ([cbbfd6f](https://github.com/plantain-00/type-coverage/commit/cbbfd6fd802175c4f226b8624a25a9a7fce98fcc))

## [1.0.5](https://github.com/plantain-00/type-coverage/compare/v1.0.4...v1.0.5) (2018-01-14)
  
* feat: check more nodes ([0c16900](https://github.com/plantain-00/type-coverage/commit/0c169004447905eebedbb6abd63a388620562b64))
* refactor: if-else to switch-case ([14750a8](https://github.com/plantain-00/type-coverage/commit/14750a8866fb267c7f3d653d846064b79cee6f5d))

## [1.0.4](https://github.com/plantain-00/type-coverage/compare/v1.0.3...v1.0.4) (2018-01-14)

## [1.0.3](https://github.com/plantain-00/type-coverage/compare/v1.0.2...v1.0.3) (2018-01-14)
  
* docs: fix install command ([e72bb18](https://github.com/plantain-00/type-coverage/commit/e72bb18c4303f8a99b369ff52753f34ab6a05c89))

## [1.0.2](https://github.com/plantain-00/type-coverage/compare/v1.0.1...v1.0.2) (2018-01-14)

## [1.0.1](https://github.com/plantain-00/type-coverage/compare/v1.0.0...v1.0.1) (2018-01-14)

## 1.0.0 (2018-01-14)
  
* feat: handle more nodes ([095c6aa](https://github.com/plantain-00/type-coverage/commit/095c6aac15c2fa8f97ff3583e983c0599e294892))
* fix: repeated block node coverage and handle paramter node ([a7dd25c](https://github.com/plantain-00/type-coverage/commit/a7dd25cc4ee8e5d45ec27d946503fb9da7bc6bb8))
* fix: unhandled object binding pattern node ([9502818](https://github.com/plantain-00/type-coverage/commit/95028182fe9d8f1ad81e991e892a105ae684f517))
* fix: false positive for global unknown identifier ([d47b6fe](https://github.com/plantain-00/type-coverage/commit/d47b6fefa92710d36c592baf5fce9660636745bd))
* ci: use conventional commit lint config ([764626f](https://github.com/plantain-00/type-coverage/commit/764626f96ee1bace909a938f63746d24882ed243))
* feat: add basic feature ([b012304](https://github.com/plantain-00/type-coverage/commit/b012304fd7b73e15c4c162b8a22787f0ffa3214c))
* Initial commit ([3f10d8e](https://github.com/plantain-00/type-coverage/commit/3f10d8e5551a61272be602c908aba463f886988b))
