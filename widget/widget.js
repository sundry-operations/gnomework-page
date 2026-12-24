// Gnomework: the household's day at a glance, with the Head Gnome. It shows the person's own Google Calendar, and holds nothing of anyone's.
// PAGE: the address of this person's own Gnomework page. "Open Gnomework" goes there. Empty: no button.
const PAGE = "";
// HOLIDAYS: the ones this household celebrates, by the keys in DATES below.
const HOLIDAYS = ["newyear", "valentine", "stpatrick", "easter", "juneteenth", "july4", "halloween", "thanksgiving", "christmas"];
// LEAVE_OUT: names of calendars that stay off this widget, such as a work calendar. Empty: all of them show.
const LEAVE_OUT = [];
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

// A setting that is missing, or of another kind, takes its default. An empty set of settings must never hide the events.
const settingsOf = ctx => Object.fromEntries(Object.entries(widget.settings).map(([key, s]) => { const v = ctx.settings?.[key]; return [key, s.type === "number" ? (+v >= s.min && +v <= s.max ? +v : s.default) : typeof v === typeof s.default ? v : s.default]; }));
const { well, ink, ground, t, second, round, root: base } = system({ ground: { light: "#EAF0EB", dark: "#1E2A21" }, well: { light: "#CFDDD1", dark: "#2E4033" }, ink: { light: "#2F4231", dark: "#EEF3EE" }, gray: { light: "#2F4231CC", dark: "#EEF3EEB3" } });
// The holidays, with the names and dates of the Gnomework page: key, name, how many days, first day in the year y. HOLIDAYS picks which ones show.
const easter = y => { const a = y % 19, b = Math.floor(y / 100), c = y % 100, h = (19 * a + b - (b >> 2) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30, l = (32 + 2 * (b % 4) + 2 * (c >> 2) - h - (c % 4)) % 7, p = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114; return dayAt(y, Math.floor(p / 31), (p % 31) + 1); };
const on = (month, day) => y => [dayAt(y, month, day)], moves = table => y => (table[y] || "").split(" ").filter(Boolean).map(x => dayAt(y, ...x.split("-").map(Number)));
const DATES = [["newyear", "New Year's", 1, on(1, 1)], ["lunar", "Lunar New Year", 1, moves({ 2027: "2-6", 2028: "1-26", 2029: "2-13", 2030: "2-2" })], ["mardigras", "Mardi Gras", 1, y => [easter(y) - 47]], ["valentine", "Valentine's Day", 1, on(2, 14)], ["stpatrick", "St. Patrick's Day", 1, on(3, 17)],
  ["eid", "Eid", 1, moves({ 2027: "3-9 5-16", 2028: "2-26 5-5", 2029: "2-14 4-24", 2030: "2-4 4-13" })], ["easter", "Easter", 1, y => [easter(y)]], ["juneteenth", "Juneteenth", 1, on(6, 19)], ["july4", "July 4th", 1, on(7, 4)], ["diwali", "Diwali", 1, moves({ 2027: "10-29", 2028: "10-17", 2029: "11-5", 2030: "10-26", 2031: "11-14", 2032: "11-2" })], ["halloween", "Halloween", 1, on(10, 31)],
  ["muertos", "D\u00EDa de los Muertos", 2, on(11, 1)], ["thanksgiving", "Thanksgiving", 1, y => [dayAt(y, 11, 22 + ((11 - new Date(Date.UTC(y, 10, 1)).getUTCDay()) % 7))]], ["hanukkah", "Hanukkah", 8, moves({ 2026: "12-4", 2027: "12-24", 2028: "12-12", 2029: "12-1", 2030: "12-20", 2031: "12-9", 2032: "11-27" })], ["christmas", "Christmas", 1, on(12, 25)], ["kwanzaa", "Kwanzaa", 7, on(12, 26)]];
const holidays = today => { const y = new Date(today * DAY).getUTCFullYear(); return DATES.filter(d => HOLIDAYS.includes(d[0])).flatMap(([, name, long, first]) => [y - 1, y, y + 1].flatMap(first).filter(a => a + long > today).map(a => ({ t: name, holiday: true, all: true, a, b: a + long, u: "", day: Math.max(today, a) }))).sort((p, q) => p.day - q.day); };
const EVERY = 30, LATE = (EVERY - 1) * 60000, HOUR = 3600000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, P = { privacy: true };
// calendar.google.com opens the Google Calendar app at that event or that day, and the website where there is no app.
const CALENDAR = "https://calendar.google.com/calendar/", safe = u => { const m = /^https:\/\/(?:www|calendar)\.google\.com\/calendar\/event\?eid=([\w-]+)/.exec(u); return m ? CALENDAR + "event?eid=" + m[1] : ""; };
const dayLink = day => CALENDAR + "r/day/" + new Date(day * DAY).toISOString().slice(0, 10).split("-").map(Number).join("/");
// With no event Google leaves the list out. Another shape is a failure. An event with no title says nothing, so it stays out.
const rowsOf = d => { if (d && d.timeZone && d.events === undefined && !d.nextPageToken) return [];
  if (!d || !Array.isArray(d.events)) throw new Error("list_events gave another shape");
  return d.events.filter(e => e && e.summary && e.status !== "cancelled" && !/^(focus_?time|working_?location)$/i.test(e.eventType || "") && !e.attendees?.some?.(p => p?.self && p.responseStatus === "declined"))
    .map(e => { const all = !!e.start?.date; return { t: String(e.summary).trim(), all, a: all ? dayOf(e.start.date) : Date.parse(e.start?.dateTime), b: all ? dayOf(e.end?.date ?? e.start.date) : Date.parse(e.end?.dateTime), u: safe(e.htmlLink) }; }).filter(e => (e.all ? e.a >= 0 : e.b > e.a)); };
// What is still to come, in the order of the days: the timed ones first, then what lasts the whole day.
// The next 3 holidays come along, however far off. One that the calendar names itself on that day shows once.
const soon = (ctx, today) => holidays(today).filter(h => !ctx.state.events.some(e => e.t.toLowerCase().includes(h.t.toLowerCase().replace(/'s day$/, "")) && (e.all ? e.a : dayOf(e.a, ctx.timeZone)) === h.a)).slice(0, 3);
// A calendar that did not answer is named as a row of its own, so that a gap never looks like a free day.
const missing = ({ state: { missed: n } }, today) => (n ? [{ t: n + (n === 1 ? " calendar" : " calendars") + " not read", holiday: true, note: true, all: false, a: 0, b: 0, u: "", day: today }] : []);
const ahead = ctx => { const o = settingsOf(ctx), now = ctx.now, today = dayOf(now, ctx.timeZone);
  return ctx.state.events.map(e => ({ ...e, day: Math.max(today, e.all ? e.a : dayOf(e.a, ctx.timeZone)) })).filter(e => (e.all ? o.showAllDayEvents && Math.max(e.b, e.a + 1) > today : e.b > now) && e.day < today + o.daysAhead)
    .concat(soon(ctx, today), missing(ctx, today)).sort((x, y) => x.day - y.day || x.all - y.all || x.a - y.a); };
const failed = ctx => !!ctx.loadError && ctx.now - ctx.state.at > LATE;
const whenOf = (ctx, e) => { const today = dayOf(ctx.now, ctx.timeZone), off = e.day - today, clock = formatOf(ctx.locale, { hour: "numeric", minute: "2-digit", hour12: ctx.units.hours === 12, timeZone: ctx.timeZone });
  const on = !e.all && e.a <= ctx.now, day = off === 0 ? "" : off < 7 ? sayDay(e.day, ctx.locale, { weekday: "short" }) : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" });
  if (e.note) return { on: false, day: "", time: "Try later", end: "" };
  if (e.holiday) return { on: false, day: off === 0 ? "Today" : off === 1 ? "Tomorrow" : (off < 7 ? day : sayDay(e.day, ctx.locale, { month: "short", day: "numeric" })), time: off > 1 ? "in " + off + " days" : "", end: "" };
  return { on, day, time: e.all ? "All day" : on ? "Now" : clock.format(new Date(e.a)), end: e.all ? "" : clock.format(new Date(e.b)) }; };

widget = {
  layout: 2,
  settings: { daysAhead: { title: "Days ahead", type: "number", min: 1, max: 14, step: 1, default: 7 }, showAllDayEvents: { title: "Show all-day events", type: "toggle", default: true } },
  initialState: { events: [], at: 0, missed: 0, read: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"], medium: ["refresh"] },
  async load(ctx) {
    // Each calendar of the household, as the Gnomework page reads them: 1 call for the list, 7 at most for the events.
    const list = (await connector.call("list_calendars", {})).data;
    if (!list || !Array.isArray(list.calendars)) throw new Error("list_calendars gave another shape");
    const off = LEAVE_OUT.map(x => x.trim().toLowerCase()), ids = list.calendars.filter(c => !off.includes(String(c?.summary || "").trim().toLowerCase())).map(c => String(c?.id || "")).filter(id => id && !/#holiday@|group\.v\.calendar/.test(id)).slice(0, 7);
    const today = dayOf(ctx.now, ctx.timeZone), at = day => new Date(day * DAY).toISOString().slice(0, 10) + "T00:00:00";
    const got = await Promise.allSettled((ids.length ? ids : ["primary"]).map(async calendarId => rowsOf((await connector.call("list_events", { calendarId, startTime: at(today), endTime: at(today + 14), timeZone: ctx.timeZone, orderBy: "startTime", pageSize: 25 })).data)));
    if (got.every(r => r.status === "rejected")) throw got[0].reason;
    const seen = new Set(), all = got.flatMap(r => r.value || []).filter(e => { const key = e.t.toLowerCase() + e.a; return !seen.has(key) && seen.add(key); });   // 1 event in 2 calendars shows once
    ctx.state.events = all.sort((x, y) => (x.all ? x.a * DAY : x.a) - (y.all ? y.a * DAY : y.a)).slice(0, 30); ctx.state.at = ctx.now; ctx.state.missed = got.filter(r => r.status === "rejected").length; ctx.state.read = got.length - ctx.state.missed;
  },
  // A new picture when something starts or ends, and at midnight. 4 at most: the gnome is in each one.
  timeline(ctx) { const at = ctx.state.events.filter(e => !e.all && e.b > ctx.now).slice(0, 4).flatMap(e => [e.a, e.b]);
    return [...new Set([...at, new Date(ctx.now).setHours(24, 0, 1), ctx.loadError ? ctx.state.at + LATE + 1000 : 0])].filter(x => x > ctx.now).sort((x, y) => x - y).slice(0, 4).map(at => ({ at, state: {} })); },
  relevantNow(ctx) { return ctx.state.events.some(e => !e.all && ctx.now >= e.a - HOUR / 2 && ctx.now < e.a); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, today = dayOf(ctx.now, ctx.timeZone), rows = ahead(ctx), small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const root = { ...base, fullBleed: true, padding: 0, align: "topLeading", design: "rounded" }, say = o => sayDay(today, ctx.locale, o), short = say({ weekday: "short" }) + " " + say({ day: "numeric" });
    const at = (align, o, ...kids) => VStack({ ...FULL, frameAlign: align, ...o }, kids);
    const her = size => at("bottomTrailing", {}, gnome(size));
    const again = at("topTrailing", { padding: { top: 16, trailing: 20 } }, round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }));
    const mine = rows.filter(e => e.day === today && !e.holiday).length;
    // The next 7 days: the date of each, today filled, and a dot under a day that has something. A tap opens that day in Google Calendar.
    const week = HStack({ spacing: 0, height: 74, maxWidth: "infinity" }, Array.from({ length: 7 }, (_, i) => { const n = rows.filter(e => !e.note && e.day === today + i).length;
      return Link(dayLink(today + i), VStack({ spacing: 5, maxWidth: "infinity" }, t(sayDay(today + i, ctx.locale, { weekday: "short" }), 13, i ? "regular" : "bold"),
        ZStack({ width: 34, height: 34, background: i ? well : ink, clip: "circle" }, t(sayDay(today + i, ctx.locale, { day: "numeric" }), 15, i ? "semibold" : "bold", { color: i ? ink : ground })), Circle({ width: 6, height: 6, fill: ink, hidden: !n, label: "Something on" }))); }));
    const free = failed(ctx) ? "Not loaded" : !s.at ? "One moment" : s.missed ? "Some missing" : "Free today";
    if (!rows.length) { const [big, note] = failed(ctx) ? ["No calendar", "Not loaded"] : !s.at ? ["Hello", "One moment"] : ["All clear", settingsOf(ctx).daysAhead > 1 ? "Next " + settingsOf(ctx).daysAhead + " days" : "Today"];
      const size = small ? 70 : medium ? 122 : f === "large" ? 160 : wide ? 300 : 280;
      return ZStack(root, her(size), at("topLeading", { align: "leading", spacing: 6, padding: 20 }, second(small ? short : say({ weekday: "long", month: "short", day: "numeric" })), t(big, small ? 20 : medium ? 28 : 34, "bold", { accentable: true, width: small ? 122 : medium ? 182 : 250, frameAlign: "leading", minScale: 0.75 }), second(note),
        small || medium || !s.at || failed(ctx) ? null : VStack({ padding: { top: wide ? 30 : 10 }, width: wide ? 380 : W - 40 }, week)), small || medium ? null : again); }
    const line = (e, size) => { const w = whenOf(ctx, e); return second(w.on ? "Now \u00B7 to " + w.end : (w.day ? w.day + (w.time ? " \u00B7 " : "") : "") + (e.holiday ? w.time : w.day && e.all ? "all day" : w.time), size, e.holiday ? {} : P); };
    const tap = (e, node) => (e.note ? node : Link(e.u || dayLink(e.day), node));
    if (small) return ZStack(root, her(72), List({ id: "day", spacing: 0, padding: { top: 12, horizontal: 20, bottom: 16 } }, Header({ height: 32 }, t(short, 15, "semibold", { ...LEFT, minScale: 0.85 })),
      rows.map(e => { const w = whenOf(ctx, e); return (VStack({ align: "leading", spacing: 4, height: H - 60, maxWidth: "infinity", frameAlign: "topLeading" }, t(e.t, 15, "bold", { ...P, lineLimit: 2, textAlign: "leading", accentable: true, ...LEFT }),
        VStack({ align: "leading", spacing: 4, width: 68, frameAlign: "leading" }, w.day ? second(w.day, 13, { ...P, minScale: 0.8 }) : null, w.time ? second(w.time, 13, { ...P, minScale: 0.8 }) : null))); })));
    // A long name in a narrow row: the time goes before it, and both share the 2 lines.
    const row = (h, size, room) => e => { const w = whenOf(ctx, e), gap = { align: "leading", spacing: size > 13 ? 6 : 4, height: h, ...LEFT };
      // From large on, a holiday says at the end of its row how far off it is.
      if (e.holiday && !e.note && !medium) return tap(e, VStack(gap, t(e.t, size, "semibold", LEFT), HStack({ spacing: 8, maxWidth: "infinity" }, second(w.day, size, LEFT), w.time ? second(w.time, size, { width: 84, frameAlign: "trailing" }) : null)));
      if (e.t.length <= room) return tap(e, VStack(gap, t(e.t, size, "semibold", { ...P, ...LEFT }), line(e, size)));
      return tap(e, VStack(gap, t((w.day ? w.day + " " : "") + (w.day && e.all ? "" : w.time + " ") + "\u00B7 " + e.t, size, "semibold", { ...P, lineLimit: 2, textAlign: "leading", ...LEFT }))); };
    if (medium) return ZStack(root, at("bottomLeading", { padding: { leading: 8 } }, gnome(122)),
      List({ id: "day", spacing: 0, padding: { top: 16, bottom: 18, trailing: 20, leading: 142 } }, Header({ height: 32 }, t(rows.length > 2 ? short : !mine ? free : say({ weekday: "short", month: "short", day: "numeric" }), 15, "bold", { ...LEFT, minScale: 0.85, accentable: true })), rows.map(row(48, 13, 21))));
    // From large on: the day's count beside her on a green hill, then the rows.
    const few = rows.length < (xl ? 4 : 3), pitch = few ? 56 : 0, band = wide ? H : few ? H - (xl ? 140 : 49) - rows.length * pitch : xl ? 140 : 117, colW = wide ? 339 : W;
    const open = PAGE ? Link(PAGE, HStack({ height: xl || wide ? 36 : 32, padding: { horizontal: 16 }, background: ink, clip: "capsule" }, t("Open Gnomework", 15, "semibold", { color: ground }))) : null;
    const count = mine ? mine + (mine === 1 ? " thing" : " things") + " today" : free;
    const words = VStack({ align: "leading", spacing: 2 }, second(say({ weekday: "long", month: "short", day: "numeric" })), t(count, 28, "bold", { contentTransition: "numericText", accentable: true }), (xl || wide) && !PAGE && s.read ? second(s.read + (s.read === 1 ? " calendar" : " calendars")) : null);
    const hill = (w, h, size, pad) => ZStack({ align: "topLeading", width: w, height: h, background: well, clip: undefined }, VStack({ width: w, height: h, frameAlign: "bottomTrailing" }, gnome(size)), VStack({ align: "leading", spacing: xl || wide ? 14 : 8, padding: pad }, Link(dayLink(today), words), open));
    if (wide) return HStack({ ...root, spacing: 0, align: "top" }, hill(colW, H, 214, 20), VStack({ spacing: 8, ...FULL, padding: { top: 16, bottom: 14, leading: 32, trailing: 20 } }, week, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, t("Coming up", 17, "semibold", LEFT)), rows.map(row(Math.floor((H - 144) / (H < 380 ? 3 : 4)), 15, 32))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
    const body = H - band - (xl ? 12 : 4) - (xl ? 14 : 13) - (xl ? 82 : 0), n = xl ? 5 : 4;
    return VStack({ ...root, spacing: 0, align: "leading" }, hill(W, band, few ? Math.min(240, band - 72) : xl ? 118 : 106, { top: 16, leading: 20 }),
      VStack({ spacing: 8, ...FULL, padding: { top: xl ? 12 : 4, bottom: xl ? 14 : 13, horizontal: 20 } }, xl ? week : null, ZStack({ align: "topTrailing", ...FULL }, List({ id: "day", spacing: 0 }, Header({ height: 32, padding: { trailing: 32 } }, t("Coming up", 17, "semibold", LEFT)), rows.map(row(pitch || Math.floor((body - 32) / n), xl || few ? 15 : 13, xl || few ? 32 : 42))), round("arrow-clockwise", "Refresh", "refresh", {}, { frameAlign: "trailing" }))));
  },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = ahead(ctx).filter(e => !e.holiday && e.day === dayOf(ctx.now, ctx.timeZone)).length; return VStack({ spacing: 0 }, ctx.state.at ? Text(String(n), { font: 20, weight: "bold", ...P }) : Icon("calendar", { font: 20 }), Text("today", { font: 13, lineLimit: 1, minScale: 0.8 })); },
    rectangular: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Gnomework", { font: 15, weight: "semibold" }),
      Text(e ? e.t : ctx.state.at ? "All clear" : "One moment", { font: 15, lineLimit: 1, ...P }), Text(e ? [w.day, w.time].filter(Boolean).join(" \u00B7 ") : sayDay(dayOf(ctx.now, ctx.timeZone), ctx.locale), { font: 15, lineLimit: 1, color: "secondary", ...P })); },
    inline: ctx => { const e = ahead(ctx)[0], w = e && whenOf(ctx, e); return Text(e ? (w.day || w.time) + " " + e.t : "All clear", { lineLimit: 1, ...P }); },
  },
};
