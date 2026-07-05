var products = ["item 1", "item 2", "item 3"];
var prices = [100, 200, 300];

function display() {
    console.clear();

        products.forEach(function (product, i) {
            console.log((i + 1) + " => " + product + "," + "product price => " + prices[i]);
        });
    }
display();


function addNewProduct() {
    var newproduct = prompt("enter product name");
    var newprice = +prompt("enter price");
    products.push(newproduct);
    prices.push(newprice);
    display();
}



function deleteproduct() {
    var Index = +prompt("enter productNumber to delete");
    products.splice(Index - 1, 1);
     prices.splice(Index - 1, 1);
    display();
}



function updateProduct() {
    var productIndex = +prompt("enter product number to update");
    var productNameUpdated = prompt("enter product name updated");
     var priceUpdated = prompt("enter price updated");
    products.splice(productIndex - 1, 1, productNameUpdated);
    prices.splice(productIndex - 1, 1, priceUpdated);
    display();
}