//  
let tubarao = sprites.create(img`
    ....................ccfff...........
    ..........fffffffffcbbbbf...........
    .........fbbbbbbbbbfffbf............
    .........fbb111bffbbbbff............
    .........fb11111ffbbbbbcff..........
    .........f1cccc11bbcbcbcccf.........
    ..........fc1c1c1bbbcbcbcccf...ccccc
    ............c3331bbbcbcbccccfccddbbc
    ...........c333c1bbbbbbbcccccbddbcc.
    ...........c331c11bbbbbcccccccbbcc..
    ..........cc13c111bbbbccccccffbccf..
    ..........c111111cbbbcccccbbc.fccf..
    ...........cc1111cbbbfdddddc..fbbcf.
    .............cccffbdbbfdddc....fbbf.
    ..................fbdbbfcc......fbbf
    ...................fffff.........fff
`, SpriteKind.Player)
tubarao.setPosition(15, 65)
scene.setBackgroundColor(5)
game.splash("A PIADA DO OVO AVÔ")
game.showLongText("Era uma vez uma família de ovos", DialogLayout.Bottom)
game.showLongText("O ovo netinho foi contar a sua mãe ovo, que seu avô ovo havia falecido", DialogLayout.Bottom)
scene.setBackgroundColor(6)
game.showLongText("Netinho Ovo: Mãe, o avô morreu ontem a noite!", DialogLayout.Bottom)
scene.setBackgroundColor(3)
game.showLongText("Mãe Ovo: Como assim filho?", DialogLayout.Bottom)
scene.setBackgroundColor(6)
game.showLongText("Netinho Ovo: Pois é mãe, Ovô morreu de parada cardíaca!", DialogLayout.Bottom)
scene.setBackgroundColor(10)
game.splash("Explicação:", "Ovo = O vô")
