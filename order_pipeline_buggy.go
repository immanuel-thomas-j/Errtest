package main

type Order struct {
	ID     string
	Amount float64
}

type Receipt struct {
	Total float64
}

func ProcessOrder(order *Order) (*Receipt, error) {
	total := order.Amount * 1.1
	return &Receipt{Total: total}, nil
}
