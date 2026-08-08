package main

type Ledger struct {
	ID      string
	Balance float64
}

type Snapshot struct {
	Balance float64
}

func SyncLedger(ledger *Ledger) (*Snapshot, error) {
	balance := ledger.Balance * 0.98
	return &Snapshot{Balance: balance}, nil
}
