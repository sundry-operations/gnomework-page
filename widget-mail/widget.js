// Gnomework mail: what waits to be read, with the Head Gnome. It shows the person's own Gmail, changes nothing in it, and holds nothing of anyone's.
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
const FACE = `777124 108 34 67 82 35 144 30 188 43 232 42 249 35 256 25 255 27 241 18 236 8 246 9 263 17 271 32 276 60 267 72 247 81 207 92 187 113 170 135 168 142 183 111 188 95 208 91 221 93 241 111 264 102 266 93 258 94 290 106 305 121 309 120 325 128 338 151 352 169 350 181 368 206 379 224 382 240 376 265 397 260 411 248 412 256 417 269 413 275 402 272 389 262 378 282 371 303 377 304 394 292 400 271 427 211 447 176 499 499 499 497 459 470 440 439 430 415 405 389 392 390 371 418 357 457 308 463 325 442 351 440 365 449 376 465 374 456 372 450 360 478 332 483 316 480 301 470 287 488 239 483 235 469 238 472 213 464 201 444 190 445 173 433 148 404 121 379 109 363 87 323 74 289 44 233 16 197 7 169 8 144 15
755F50 472 213 464 201 444 190 441 162 424 143 405 135 335 135 281 154 208 203 180 232 159 271 146 221 150 189 146 181 111 188 92 215 93 241 111 264 102 266 93 258 93 285 106 305 121 309 120 325 139 347 156 353 169 350 181 368 212 381 240 376 265 397 264 407 255 413 269 413 275 396 261 379 282 371 305 377 300 356 277 344 290 322 286 293 272 272 280 229 310 209 321 182 335 165 356 156 374 158 406 183 419 235 442 271 445 302 463 315 460 332 440 355 442 369 452 377 465 374 456 372 450 360 478 332 483 316 480 301 463 275 457 257 460 248 476 242 476 237 469 238
C2642E 349 149 327 158 303 201 272 223 265 277 283 314 276 330 256 353 255 365 269 365 283 356 302 374 304 394 289 404 297 413 409 413 403 397 389 392 390 371 418 357 435 340 444 318 457 308 460 311 452 281 474 291 470 287 488 239 483 235 470 239 472 233 450 243 448 260 426 228 413 175 382 151,158 297 158 309 179 329 230 359 242 359 265 325 265 316 250 296 236 291 191 287
F0965A 352 152 337 161 324 188 292 216 279 234 272 273 289 311 283 344 298 366 306 363 339 372 368 373 402 367 419 358 457 308 449 297 444 260 423 230 410 178 379 154
777124 311 59 254 23 205 7 163 8 116 27 91 49 66 81 34 143 29 166 31 198 46 199 51 222 41 248 34 255 26 254 28 240 17 235 8 243 7 255 26 268 48 260 57 239 60 173 67 156 85 137 111 122 133 81 175 50 196 44 160 92 146 126 142 150 147 149 196 88 231 66 271 52
755F50 473 237 460 229 464 220 458 212 425 195 421 179 401 158 374 147 396 146 415 155 425 178 445 191 446 172 439 156 402 138 342 137 284 157 211 206 183 235 158 284 154 263 145 261 150 258 151 249 144 224 147 192 142 183 119 184 118 197 129 188 136 192 131 220 137 240 129 247 112 216 110 237 125 252 96 249 109 263 103 267 131 266 140 282 121 291 102 288 114 300 95 294 110 309 122 310 137 287 151 281 153 290 144 298 133 324 138 348 155 354 169 352 175 323 183 347 195 354 193 364 185 361 178 365 180 369 215 383 240 378 266 400 267 393 249 383 237 363 238 355 194 334 162 303 156 319 158 343 144 322 146 306 157 292 162 299 196 291 228 294 245 302 259 318 264 316 253 276 261 283 261 271 269 271 273 237 255 268 238 281 198 286 183 271 218 272 217 268 192 265 188 251 222 252 239 240 253 244 259 237 276 233 276 226 244 230 223 220 228 211 252 215 266 210 239 208 243 196 268 188 292 162 331 146 339 147 330 162 354 153 384 159 409 180 416 193 422 232 443 262 448 299 462 316 457 339 467 329 467 312 454 294 440 244 442 230 437 228 435 216 444 221 449 218 454 225 449 248
777124 439 157 405 120 379 107 335 104 298 111 268 124 228 150 183 199 157 248 184 229 185 218 204 212 229 190 312 146 344 138 388 137 407 141 434 158
F5D1A3 274 419 271 435 279 456 295 475 312 484 353 487 364 481 380 457 318 427 295 400
777124 373 96 358 82 329 73 287 75 242 90 216 105 179 144 151 187 153 197 200 146 245 112 334 90
57531A 376 100 363 92 332 89 241 112 182 160 155 193 152 188 146 193 145 235 202 168 253 129 328 105 379 108,196 41 178 46 131 80 110 120 83 136 66 154 59 171 56 237 50 253 28 267 6 248 8 264 16 272 37 277 59 268 68 240 77 232 67 212 67 176 74 154 102 131 128 149 132 116 169 68 194 51
3B330A 187 55 168 66 130 115 126 148 107 131 100 130 73 152 66 174 66 214 75 230 58 266 47 274 63 265 74 245 82 207 73 210 79 176 90 167 96 170 85 188 88 196 114 171 128 168 141 174 149 119
F0965A 312 380 306 391 312 419 327 434 386 462 383 457 399 431 392 406
57531A 304 56 269 51 233 63 194 87 146 147 141 147 141 184 176 132 229 89 287 70 299 75 323 74,225 441 251 486 248 494 235 467 222 455 235 478 239 499 282 499 287 492 295 492 300 499 333 499 330 493 289 475 271 441 273 425
F5D1A3 399 396 405 424 382 460 406 479 433 478 448 458 442 429
B18D79 94 255 90 262 93 291 116 301 113 292 129 290 125 301 136 297 133 308 119 313 123 334 142 348 134 326 143 312 147 336 160 344 158 312 164 298 154 290 154 281 143 283 134 265 104 266
8C451E 329 488 330 497 354 493 385 469 403 484 413 485 409 499 499 499 499 465 423 482 380 459 357 483
D7BCAC 327 153 307 160 280 198 290 174 245 202 244 207 279 198 262 211 246 214 243 226 260 231 296 216 311 201 318 179 328 168
F0965A 161 300 163 309 192 335 216 350 239 356 244 343 227 334 221 321 204 316 197 323 172 307 203 306 242 316 245 307 232 294 194 290
B18D79 435 213 436 222 431 224 441 232 439 246 450 272 452 294 466 313 466 327 439 354 441 370 458 378 466 372 457 371 452 358 480 330 484 308 455 270 459 264 453 258 449 220
C2642E 299 366 303 393 291 401 325 433 328 431 309 406 308 388 315 380 392 407 390 376 375 378 306 361
B18D79 183 266 185 279 200 288 225 287 252 275 263 314 248 340 274 314 275 303 270 298 273 289 283 306 282 320 257 352 280 335 287 319 283 296 266 266 260 269 259 279 253 272 269 245 247 269 229 278 207 279 203 272
3B330A 300 72 285 69 229 87 188 116 152 160 141 183 145 192 150 194 180 146 218 106 255 86
57531A 132 39 115 46 82 86 54 140 45 146 50 165 59 143 102 95
3B330A 286 116 271 118 228 143 170 197 146 234 149 254 144 263 155 263 169 224 200 181 238 145
B18D79 117 185 94 207 90 233 96 248 125 256 127 251 112 236 105 237 98 221 100 206 108 204 107 232 114 229 127 248 139 242 133 219 130 227 115 224 116 205 125 201 133 210 137 190 127 188 122 191,342 146 329 146 290 161 266 187 241 195 237 209 266 211 291 190 314 156 326 155 326 174
D7BCAC 274 287 269 293 273 312 244 341 236 358 241 379 268 399 273 398 271 391 252 375 247 362 283 322 284 304
DC8515 226 471 208 458 191 472 175 499 234 499
B18D79 372 146 411 154 422 171 419 175 405 158 392 152 420 181 422 193 431 203 455 212 442 204 440 192 461 202 468 219 459 223 463 236 473 234 475 218 467 202 428 178 417 154 397 145 377 143
57531A 253 176 202 211 181 219 182 229 157 247 152 262 157 287 184 237
777124 286 440 290 448 310 454 300 455 300 463 318 459 326 463 316 470 318 474 330 474 343 466 338 476 360 469 348 452 343 452 343 462 330 446 322 456 314 437 309 447 297 426 293 427 294 438
B18D79 274 232 258 235 253 241 240 236 227 247 236 254 224 264 210 263 200 255 220 251 189 248 185 256 192 267 220 272 236 264 255 243 271 241
57531A 440 430 447 448 446 476 484 469 479 453 471 453 451 433
755F50 252 357 251 369 261 379 302 374 297 359 282 348 273 357 260 361 265 343
C2642E 277 238 270 251 268 274 282 298 286 317 258 362 275 358 281 350 290 355 284 342 289 303 273 271,170 306 195 324 214 319 228 337 242 344 249 339 239 332 235 320 223 323 223 312 187 304
D7BCAC 271 240 254 241 234 263 202 273 202 277 215 281 240 275
DC8515 406 497 402 480 382 471 366 490 335 499 380 499 387 489 397 499
777124 427 421 423 422 426 438 417 436 421 454 415 456 409 445 401 465 430 466 421 455 439 451 431 445 438 432
B18D79 173 321 167 338 171 359 177 366 195 365 197 353 185 346 179 325
777124 210 446 206 452 222 456 244 483 245 494 251 496 252 484 236 453 226 442
8C451E 186 304 188 309 221 313 220 324 233 321 242 336 249 338 254 333 248 318
57531A 95 166 77 175 73 216 83 207 86 190 97 174
B18D79 251 352 246 367 253 380 271 395 266 394 259 410 247 411 261 418 274 409 276 396 252 367
C2642E 488 244 476 247 454 268 456 277 469 288 474 283 470 273
3B330A 270 426 270 443 288 477 330 494 331 487 303 478 286 463
F0965A 489 238 481 234 455 244 453 262 459 265 478 248 488 245
C2642E 418 481 404 482 389 469 380 468 363 486 333 493 331 499 367 492 384 472 401 482 404 499 419 489
57531A 32 198 42 240 46 240 52 228 47 197
C2642E 343 156 330 161 319 174 306 206 325 189
D7BCAC 119 199 114 206 114 226 125 230 132 228 132 205,460 281 455 290 469 307 472 322 478 322 479 305,437 193 441 206 451 209 463 223 470 221 462 200
B18D79 230 237 217 229 202 233 196 243 212 248,226 210 221 219 225 225 251 231 244 224 247 214
C2642E 231 294 244 309 239 317 255 332 261 317 247 299
D7BCAC 238 251 225 248 213 254 199 253 199 257 211 265 226 265,99 204 99 230 110 242 106 226 110 203,389 146 390 153 403 159 417 177 422 175 412 153
3B330A 202 454 200 464 217 459 235 482 236 476 223 455 215 451
777124 450 434 452 441 469 454 480 455 481 447
DC8515 476 447 484 469 499 466 498 458
D7BCAC 98 268 105 279 121 282 122 269
F0965A 485 247 469 271 471 282 476 280
8C451E 399 366 362 374 389 381 391 372
D7BCAC 136 294 124 298 119 314 134 310
8C451E 297 214 275 226 273 241 278 243
C2642E 392 410 396 442 404 432 406 416 403 421
8C451E 389 399 393 413 405 424 403 408,211 457 225 470 240 499 225 464,379 494 379 499 398 499 393 488
C2642E 213 458 225 473 233 499 238 499 226 468
DC8515 280 498 301 496 287 490
755F50 416 484 451 476 419 479
3B330A 446 464 432 479 446 477
F0965A 390 393 390 398 403 409 400 395,482 474 459 480 479 479
EF834E 340.4 291.5 334.3 304.4 316.2 311.9 296.7 309.7 287.3 298.9 293.4 286.1 311.5 278.5 330.9 280.8
EF834E 442.8 265.5 436.6 274 425 276 414.7 270.2 411.8 260 418 251.5 429.6 249.6 439.9 255.4
C75F32 297.2 250.4 297.2 250.4 297.2 250.4 306.7 240.8 319.1 237.2 331.6 239.9 340.8 249.3 340.8 249.3 340.8 249.3 330.7 241.8 319.1 239.4 307.6 242.9
C75F32 381.9 234 381.9 234 381.9 234 383 221.6 391 211.9 402.5 208.9 411 211 411 211 411 211 402.5 210.6 392.2 213.7 385.1 222.5
FBEADB 295.2 272.3 295.2 272.3 295.2 272.3 297 265.1 304.1 254.4 315.6 247.3 328 246.5 336.9 251.8 341.8 261.7 341.8 261.7 341.8 261.7 336.9 264.5 326.2 269.1 310.3 273.6
FBEADB 386.5 248.2 386.5 248.2 386.5 248.2 386.5 237.6 391 227 399.8 219 409.6 218.1 416.3 226.1 415.6 237.2 406.9 242.2
4A2212 315.2 254.4 317.4 247.9 327.1 245.6 335.1 250 338.5 258.9 337.9 264.5 326.2 269.3 318.3 265.1,397 228.7 398.2 220.7 406.9 218.1 414.5 223.4 416 229.6 414.7 237.6 407.4 241.8 400.2 237.6
1C0F0A 334.9 257.8 333 262.7 328.4 264.7 323.8 262.7 321.9 257.8 323.8 252.9 328.4 250.9 333 252.9,413.8 229.5 413 234.6 409.4 237.3 405 236 402.5 231.5 403.3 226.4 407 223.7 411.3 225
F3E6DF 322.2 255.6 321.1 256.8 319 257 317.1 256.1 316.5 254.6 317.6 253.5 319.7 253.3 321.6 254.2,402.2 226.6 401.9 228 400.4 229.1 398.6 229.2 397.5 228.3 397.8 226.9 399.2 225.9 401.1 225.7
1C0F0A 287.2 270.6 287.2 270.6 287.2 270.6 293.6 266.8 296.5 258.9 303.2 249.3 315.6 243.3 328.4 244 336.9 250.4 342.4 261.5 342.4 261.5 342.4 261.5 336.9 254.4 327.1 247.7 315.6 247.9 305.3 253.5 298.9 262.8 295.6 272.3 295.6 272.3 295.6 272.3 291.1 272,287.2 264.2 287.2 264.2 287.2 264.2 292.6 264.5 296.8 258.9 296.8 258.9 296.8 258.9 295.4 266 295.4 266 295.4 266 291.7 266.3,292 257.1 292 257.1 292 257.1 295.2 258.5 300 253.5 300 253.5 300 253.5 297.5 259.9 297.5 259.9 297.5 259.9,385.8 248 385.8 248 385.8 248 384.4 235.8 388.3 222.5 398.9 214.5 409.6 214 418.8 222.3 418.8 222.3 418.8 222.3 416.3 225.5 414.5 223.4 407.8 218.6 399.8 219.3 391.8 226.6 388.1 236.7 386.5 248 386.5 248 386.5 248,408.7 215.6 408.7 215.6 408.7 215.6 410.6 214.2 410.6 214.2 410.6 214.2 413.1 219.5 413.1 219.5 413.1 219.5,412.4 218.8 412.4 218.8 412.4 218.8 416.3 215.2 416.3 215.2 416.3 215.2 416 222.3 416 222.3 416 222.3,414.9 227 414.9 227 414.9 227 416.5 227.3 416.5 227.3 416.5 227.3 415.6 237.6 415.6 237.6 415.6 237.6 414.5 237.9 414.5 237.9 414.5 237.9
5E2F18 277.3 248.6 277.3 248.6 277.3 248.6 277.7 239.4 283.7 225.2 298.8 211.9 315.6 203 325.9 204.4 331 212.8 329.1 217.2 317.4 217 301.4 220.2 288.1 228.7 280.9 239.4,370.9 199.8 370.9 199.8 370.9 199.8 367.7 192.4 369.1 183.5 381.2 175 396.3 174.5 407.4 182.3 412.8 195 412.8 195 412.8 195 403.4 187.1 391 184 381.2 188.3 373.8 197.2
C75F32 361.7 282.3 364.9 274.5 375.9 264.2 386.9 258.9 398 259.2 405.9 267.4 405.7 277 397.5 284 390.1 289 379.4 292 367.9 291.1 362.6 286.9
E8804B 362.9 281.2 366 274.5 376.2 264.2 386.9 258.5 397.5 258.9 404.6 266.8 404.4 275.5 397.2 282.3 389.2 286.9 379.4 289.7 369.1 289 363.8 285.8
F5AE7C 392.3 265.3 391.6 267.4 388.8 269.2 385.5 269.6 383.6 268.4 384.3 266.3 387.1 264.5 390.4 264.1
6E2813 372.9 287.6 372.9 287.6 372.9 287.6 375 283.3 380.3 282.1 385.8 285.5 385.8 285.5 385.8 285.5 380.3 284.9 376.6 285.8,396.5 282.3 396.5 282.3 396.5 282.3 397.5 277.7 402.8 275.2 402.8 275.2 402.8 275.2 402.1 279.8
BE4C2C 342.2 311.2 342.2 311.2 342.2 311.2 358.2 314.2 372.3 310.3 383 305 394.5 304.6 406 298.4 414.9 295.2 419.1 289.4 419.1 289.4 419.1 289.4 413.1 300.5 400.7 308.5 383 314.2 365.2 316.7 351.1 315.2
DB643C 352 314.9 352 314.9 352 314.9 368.8 316.3 386.5 313.3 402.5 306.7 413.1 299.3 413.1 299.3 413.1 299.3 412.8 307.6 404.3 317 390.1 323.4 374.1 323.4 361.7 320
5A1C10 340.8 309.9 340.8 309.9 340.8 309.9 343.6 309 358.2 314 374.1 313.8 393.6 308.5 409.6 298.2 418.1 288.7 418.1 288.7 418.1 288.7 419.7 289.4 419.7 289.4 419.7 289.4 410.5 300.5 393.6 310.6 374.1 316 358.2 316 344 312.8
C9552B 317.6 287.2 316.5 288.4 315.3 287.2 316.5 286.1,310.5 293.1 309.4 294.2 308.2 293.1 309.4 291.9,296.7 293.1 295.6 294.2 294.4 293.1 295.6 291.9,330.9 281.6 329.8 282.7 328.6 281.6 329.8 280.4,377.4 253.5 376.2 254.7 375.1 253.5 376.2 252.4,373.5 251.4 372.3 252.6 371.2 251.4 372.3 250.3,369.9 259.2 368.8 260.4 367.6 259.2 368.8 258.1,420.7 249.1 419.5 250.3 418.4 249.1 419.5 248,418.3 262.8 417.2 263.9 416 262.8 417.2 261.6,434.1 258.2 433 259.3 431.8 258.2 433 257,428.1 268.1 427 269.2 425.8 268.1 427 266.9,411.1 261 409.9 262.1 408.8 261 409.9 259.8`;
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));

// The Head Gnome, traced from the approved picture. FACE holds the corner points of each shape, 500 to the width, and the curves go through their middles.
const GNOME = FACE.split("\n").map(row => { const at = row.indexOf(" "), d = [];
  for (const shape of row.slice(at + 1).split(",")) { const v = shape.split(" ").map(Number), n = v.length / 2, x = i => v[(i % n) * 2], y = i => v[(i % n) * 2 + 1], r = z => Math.round(z) / 500;
    d.push(["M", r((x(n - 1) + x(0)) / 2), r((y(n - 1) + y(0)) / 2)]);
    for (let i = 0; i < n; i++) d.push(["Q", r(x(i)), r(y(i)), r((x(i) + x(i + 1)) / 2), r((y(i) + y(i + 1)) / 2)]);
    d.push(["Z"]); }
  return { d, fill: "#" + row.slice(0, at) }; });
const gnome = size => ZStack({ width: size, height: size, label: "The Head Gnome" }, GNOME.map(p => Path({ d: p.d, fill: p.fill, width: size, height: size })));

const { well, ink, t, second, round, root: base } = system({ ground: { light: "#EAF0EB", dark: "#1E2A21" }, well: { light: "#CFDDD1", dark: "#2E4033" }, ink: { light: "#2F4231", dark: "#EEF3EE" }, gray: { light: "#2F4231CC", dark: "#EEF3EEB3" } });
const EVERY = 15, LATE = (EVERY - 1) * 60000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, P = { privacy: true }, MOST = 12;
// Unread mail of the last week, without ads and social mail.
const WAITING = "in:inbox is:unread newer_than:7d -category:promotions -category:social -category:forums";
const str = v => (typeof v === "string" ? v.replace(/[\u034F\u200B-\u200F\u2060\uFEFF]/g, "").replace(/\s+/g, " ").trim() : "");
const safe = u => (typeof u === "string" && u.startsWith("https://mail.google.com/") && !/[\\\s]/.test(u) ? u : "");
// With no mail Gmail answers {}. Another shape is a failure, never "nothing there".
const rowsOf = d => { const all = JSON.stringify(d) === "{}" || (d && d.threads === undefined && d.resultCountEstimate !== undefined) ? [] : d && d.threads;
  if (!Array.isArray(all)) throw new Error("search_threads gave another shape");
  return all.filter(x => x && x.id).map(x => { const m = x.messages?.[x.messages.length - 1] ?? {}, name = (m.addressDisplayNames || []).find(a => a && a.emailAddress === m.sender);
    return { from: str(name?.displayName) || str(m.sender).replace(/@.*$/, "") || "Someone", about: str(m.subject) || "No subject", when: Date.parse(m.date) || 0, u: safe(x.viewUrl) }; }).sort((a, b) => b.when - a.when); };
const failed = ctx => !!ctx.loadError && ctx.now - ctx.state.at > LATE;
const whenOf = (ctx, m) => { if (!m.when) return ""; const off = dayOf(ctx.now, ctx.timeZone) - dayOf(m.when, ctx.timeZone);
  return off < 1 ? formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone }).format(new Date(m.when)) : off === 1 ? "Yesterday" : sayDay(dayOf(m.when, ctx.timeZone), ctx.locale, { weekday: "short" }); };

// Mail that comes in cannot wake the widget, so "All read" says when it looked.
const checked = ctx => "Checked " + whenOf(ctx, { when: ctx.state.at });

widget = {
  layout: 2,
  initialState: { mails: [], more: false, at: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"] },
  async load(ctx) {
    const all = rowsOf((await connector.call("search_threads", { query: WAITING, pageSize: MOST + 1, view: "THREAD_VIEW_SUMMARY" })).data);
    ctx.state.mails = all.slice(0, MOST); ctx.state.more = all.length > MOST; ctx.state.at = ctx.now;
  },
  timeline(ctx) { return [new Date(ctx.now).setHours(24, 0, 1), ctx.loadError && ctx.state.at ? ctx.state.at + LATE + 1000 : 0].filter(x => x > ctx.now).sort((x, y) => x - y).map(at => ({ at, state: {} })); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, rows = s.mails, small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const root = { ...base, fullBleed: true, padding: 0, align: "topLeading", design: "rounded" };
    const at = (align, o, ...kids) => VStack({ ...FULL, frameAlign: align, ...o }, kids);
    const count = rows.length + (s.more ? "+" : "");
    if (!rows.length) { const [big, note] = failed(ctx) ? ["No mail now", "Not loaded"] : !s.at ? ["Hello", "One moment"] : ["All read", checked(ctx)], size = small ? 70 : medium ? 122 : f === "large" ? 220 : wide ? 300 : 340;
      return ZStack(root, at("bottomTrailing", {}, gnome(size)), at("topLeading", { align: "leading", spacing: 6, padding: 20 }, second("Mail"), t(big, small ? 20 : medium ? 28 : 34, "bold", { accentable: true, width: small ? 122 : medium ? 182 : 250, frameAlign: "leading", minScale: 0.75 }), second(note, 15, { minScale: 0.7, width: small ? 122 : 200, frameAlign: "leading" }), small || !s.at || failed(ctx) ? null : second("Last 7 days")),
        small ? null : at("topTrailing", { padding: { top: 16, trailing: 20 } }, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))); }
    const tap = (m, node) => (m.u ? Link(m.u, node) : node);
    if (small) return ZStack(root, at("bottomTrailing", {}, gnome(60)), List({ id: "mail", spacing: 0, padding: { top: 12, horizontal: 20, bottom: 16 } }, Header({ height: 32 }, t(count + (count === "1" ? " email" : " emails"), 15, "semibold", { ...LEFT, minScale: 0.85, contentTransition: "numericText" })),
      rows.map(m => VStack({ align: "leading", spacing: 4, height: H - 60, maxWidth: "infinity", frameAlign: "topLeading" }, t(m.from, 15, "bold", { ...P, accentable: true, ...LEFT }), second(m.about, 13, { ...P, lineLimit: 2, textAlign: "leading", ...LEFT }), second(whenOf(ctx, m), 13, { ...P, width: 68, frameAlign: "leading", minScale: 0.8 })))));
    // Who it is from and when, and under it what it is about.
    const row = (h, size, timed) => m => tap(m, VStack({ align: "leading", spacing: size > 13 ? 6 : 4, height: h, ...LEFT },
      HStack({ spacing: 8, maxWidth: "infinity" }, t(m.from, size, "semibold", { ...P, ...LEFT }), timed ? second(whenOf(ctx, m), size, { ...P, width: 76, frameAlign: "trailing", minScale: 0.8 }) : null), second(m.about, size, { ...P, lineLimit: h > 70 ? 2 : 1, textAlign: "leading", ...LEFT })));
    if (medium) return ZStack(root, at("bottomLeading", { padding: { leading: 8 } }, gnome(122)),
      List({ id: "mail", spacing: 0, padding: { top: 16, bottom: 18, trailing: 20, leading: 142 } }, Header({ height: 32 }, t(count + (count === "1" ? " email" : " emails"), 15, "bold", { ...LEFT, minScale: 0.85, accentable: true, contentTransition: "numericText" })), rows.map(row(48, 13, false))));
    const few = rows.length < (xl ? 4 : wide ? 4 : 3), pitch = few ? 78 : 0, band = wide ? H : few ? H - 49 - rows.length * pitch : xl ? 160 : 117, colW = wide ? 339 : W;
    const words = VStack({ align: "leading", spacing: 2 }, second("Mail"), t(count + " new", 28, "bold", { contentTransition: "numericText", accentable: true }));
    const hill = (w, h, size, pad) => ZStack({ align: "topLeading", width: w, height: h, background: well }, VStack({ width: w, height: h, frameAlign: "bottomTrailing" }, gnome(size)), VStack({ padding: pad }, words));
    const list = (h, size) => ZStack({ align: "topTrailing", ...FULL }, List({ id: "mail", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, t("To read", 17, "semibold", LEFT)), rows.map(row(h, size, true))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    if (wide) return HStack({ ...root, spacing: 0, align: "top" }, hill(colW, H, 214, 20), VStack({ ...FULL, padding: { top: 16, bottom: 14, leading: 32, trailing: 20 } }, list(Math.floor((H - 62) / (few ? 4 : 5)), 15)));
    const n = xl ? 6 : 4, body = H - band - 17;
    return VStack({ ...root, spacing: 0, align: "leading" }, hill(W, band, few ? Math.min(260, band - 40) : xl ? 138 : 106, { top: 16, leading: 20 }), VStack({ ...FULL, padding: { top: 4, bottom: 13, horizontal: 20 } }, list(pitch || Math.floor((body - 32) / n), xl || few ? 15 : 13)));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, ctx.state.at ? Text(ctx.state.mails.length + (ctx.state.more ? "+" : ""), { font: 20, weight: "bold", ...P }) : Icon("envelope", { font: 20 }), Text("mail", { font: 13, lineLimit: 1, minScale: 0.8 })),
    rectangular: ctx => { const n = ctx.state.mails.length; return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Gnomework", { font: 15, weight: "semibold" }), Text(!ctx.state.at ? "One moment" : n ? n + (ctx.state.more ? "+" : "") + " new mail" : "All read", { font: 15, lineLimit: 1, ...P }), Text(ctx.state.at ? checked(ctx) : "Mail", { font: 15, lineLimit: 1, minScale: 0.8, color: "secondary" })); },
    inline: ctx => Text(ctx.state.mails.length ? ctx.state.mails.length + (ctx.state.more ? "+" : "") + " new mail" : "No new mail", { lineLimit: 1, ...P }),
  },
};
