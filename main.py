# 
tubarao = sprites.create(img("""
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
"""), SpriteKind.player)

tubarao.set_position(15, 65)

scene.set_background_color(5)
game.splash("A PIADA DO OVO AVÔ")

game.show_long_text("Era uma vez uma família de ovos", DialogLayout.BOTTOM)
game.show_long_text("O ovo netinho foi contar a sua mãe ovo, que seu avô ovo havia falecido", DialogLayout.BOTTOM)

scene.set_background_color(6)
game.show_long_text("Netinho Ovo: Mãe, o avô morreu ontem a noite!", DialogLayout.BOTTOM)

scene.set_background_color(3)
game.show_long_text("Mãe Ovo: Como assim filho?", DialogLayout.BOTTOM)

scene.set_background_color(6)
game.show_long_text("Netinho Ovo: Pois é mãe, Ovô morreu de parada cardíaca!", DialogLayout.BOTTOM)

scene.set_background_color(10)
game.splash("Explicação:", "Ovo = O vô")