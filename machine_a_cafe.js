function machine_a_cafe(eau_mdt, cafe_mdt, prix, stock_eau, stock_cafe, nb_clients) {
    let cafe_vendu = 0
    while (stock_eau >= eau_mdt && stock_cafe >= cafe_mdt && nb_clients != 0) {
        stock_eau -= eau_mdt
        stock_cafe -= cafe_mdt
        nb_clients -= 1
        cafe_vendu += 1
        console.log("Eau restant :", stock_eau, "ml, Café restant :", stock_cafe, "g, Argent gagné :", cafe_vendu * prix)
    }
    console.log("Nombre de café distribué :", cafe_vendu)
    console.log("Client non servis :", nb_clients)
    console.log("Eau restante", stock_eau, "ml")
    console.log("Café moulu restant", stock_cafe)
    console.log("Argent gagné :", cafe_vendu * prix)
}

machine_a_cafe(60, 8, 1.45, 6000, 880, 100)